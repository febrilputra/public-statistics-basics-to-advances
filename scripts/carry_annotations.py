#!/usr/bin/env python3
"""Carry your own PDF annotations from an old export of a lesson to its new export.

    python scripts/carry_annotations.py OLD.pdf NEW.pdf

export_markdown.pl runs this for you: before it overwrites a PDF it keeps the old
copy, prints the new one, then calls this script. Annotations are the pen strokes,
highlights, text boxes, shapes and sticky notes that apps such as Drawboard PDF,
Acrobat or Edge save on top of the page. If the old PDF has none, nothing happens.

Each annotation is tied to what lies under it in the old PDF:
  * a figure, if the annotation is mostly on a figure, or
  * the words under it, or the nearest line of text for a note in the margin.
If that figure or those words are still in the new PDF (unchanged), the annotation
is moved to their new place, even if they moved down or onto another page.
Highlights on text that now wraps differently are redrawn on the new words.
If the text or figure under an annotation changed, the annotation is not guessed
into place: a picture of it, with the old text around it, goes on a page at the
end headed "Notes kept from an earlier version". Those pages are carried forward
on every later export, so nothing you wrote is lost.

Exit code 0 = done (or nothing to carry), 3 = PyMuPDF missing, 1 = error.
Needs PyMuPDF (pip install pymupdf).
"""
import datetime
import html
import os
import re
import statistics
import sys

try:
    import pymupdf
except ImportError:
    try:
        import fitz as pymupdf
    except ImportError:
        print("    carry_annotations: PyMuPDF is not installed (pip install pymupdf)")
        sys.exit(3)

MARKER = "Notes kept from an earlier version"
SKIP = {pymupdf.PDF_ANNOT_LINK, pymupdf.PDF_ANNOT_POPUP, pymupdf.PDF_ANNOT_WIDGET}
MARKUP = {pymupdf.PDF_ANNOT_HIGHLIGHT: "add_highlight_annot", pymupdf.PDF_ANNOT_UNDERLINE: "add_underline_annot",
          pymupdf.PDF_ANNOT_STRIKE_OUT: "add_strikeout_annot", pymupdf.PDF_ANNOT_SQUIGGLY: "add_squiggly_annot"}
FOOTER = 45      # points at the bottom of each page holding the "2 / 5" page number, never an anchor
CONTEXT = 10     # words either side used to pick the right place when the anchor text occurs twice
TOLERANCE = 2.0  # points: anchor words that moved together by more than this have reflowed
NUM = r"[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?"


# ------------------------------------------------------------------ reading a PDF
def appendix_pages(doc):
    return {i for i, p in enumerate(doc) if MARKER in p.get_text()[:200]}


def word_list(doc, skip):
    """Every word of the document in reading order: (page, rect, text)."""
    out = []
    for pno, page in enumerate(doc):
        if pno in skip:
            continue
        bottom = page.rect.height - FOOTER
        for w in page.get_text("words"):
            r = pymupdf.Rect(w[:4])
            if r.y0 < bottom:
                out.append((pno, r, w[4]))
    return out


def image_list(doc, skip):
    """Every picture: (page, bbox, digest), in reading order."""
    out = []
    for pno, page in enumerate(doc):
        if pno in skip:
            continue
        for im in page.get_image_info(hashes=True):
            r = pymupdf.Rect(im["bbox"])
            if r.width > 20 and r.height > 20:
                out.append((pno, r, im.get("digest")))
    return out


def user_annotations(pages, skip):
    """(page number, annotation) for every annotation a person added. pages must stay loaded while these are used."""
    return [(pno, a) for pno, page in enumerate(pages) if pno not in skip
            for a in page.annots() if a.type[0] not in SKIP]


# ------------------------------------------------------------------ finding where an annotation now belongs
def anchor_words(words, pno, rect):
    """Indices of the words an annotation is attached to."""
    box = rect + (-2, -2, 2, 2)
    on_page = [i for i, (p, r, _) in enumerate(words) if p == pno]
    hit = [i for i in on_page if box.contains((words[i][1].tl + words[i][1].br) / 2)]
    if hit:
        return hit
    if not on_page:
        return []
    # a note in the margin, or a stroke under a line: attach it to the nearest line of text
    def gap(i):
        r = words[i][1]
        return max(0, r.y0 - rect.y1, rect.y0 - r.y1)
    near = min(on_page, key=gap)
    y = (words[near][1].y0 + words[near][1].y1) / 2
    return [i for i in on_page if abs((words[i][1].y0 + words[i][1].y1) / 2 - y) < 2.5]


def find_span(old_texts, new_texts, positions, lo, hi):
    """Where the old words lo..hi occur, unchanged, in the new document (start index or None)."""
    seq = old_texts[lo:hi + 1]
    cands = [j for j in positions.get(seq[0], []) if new_texts[j:j + len(seq)] == seq]
    if not cands:
        return None

    def score(j):
        before = sum(a == b for a, b in zip(reversed(old_texts[max(0, lo - CONTEXT):lo]),
                                            reversed(new_texts[max(0, j - CONTEXT):j])))
        after = sum(a == b for a, b in zip(old_texts[hi + 1:hi + 1 + CONTEXT],
                                           new_texts[j + len(seq):j + len(seq) + CONTEXT]))
        return before + after

    rel = lo / max(1, len(old_texts))
    best = max(cands, key=lambda j: (score(j), -abs(j / max(1, len(new_texts)) - rel)))
    if len(cands) > 1 and len(seq) < 3 and score(best) == 0:
        return None  # a word or two that occurs in several places, with nothing around it left to tell them apart
    return best


# ------------------------------------------------------------------ copying the annotation object itself
def copy_object(src, dst, xref, memo):
    """Copy one PDF object (and everything it refers to) from src into dst."""
    if xref in memo:
        return memo[xref]
    new = dst.get_new_xref()
    memo[xref] = new
    obj = src.xref_object(xref, compressed=True)
    obj = re.sub(r"(\d+)\s+(\d+)\s+R\b", lambda m: "%d 0 R" % copy_object(src, dst, int(m.group(1)), memo), obj)
    dst.update_object(new, obj)
    if src.xref_is_stream(xref):
        # copy the stream bytes exactly as stored, then put back the keys saying how they are compressed
        dst.update_stream(new, src.xref_stream_raw(xref), compress=False)
        for key in ("Filter", "DecodeParms"):
            kind, val = src.xref_get_key(xref, key)
            if kind != "null":
                if kind == "xref":
                    val = "%d 0 R" % copy_object(src, dst, int(val.split()[0]), memo)
                dst.xref_set_key(new, key, val)
    return new


def transform_value(value, f):
    """Apply f(x, y) to every (x, y) pair in a PDF number array, keeping nested arrays."""
    def one(m):
        nums = [float(v) for v in re.findall(NUM, m.group(1))]
        pts = [f(nums[k], nums[k + 1]) for k in range(0, len(nums) - 1, 2)]
        return "[" + " ".join("%.3f %.3f" % p for p in pts) + "]"
    return re.sub(r"\[([^\[\]]*)\]", one, value)


def place_raw(src, dst, annot, pno_new, fpdf):
    """Copy an annotation exactly (its own appearance included) onto new page pno_new, moving its points with fpdf."""
    root = src.xref_object(annot.xref, compressed=True)
    root = re.sub(r"/(P|Popup|Parent|IRT)\s+\d+\s+\d+\s+R", "", root)
    root = re.sub(r"/StructParent\s+\d+", "", root)
    memo = {}
    new = dst.get_new_xref()
    memo[annot.xref] = new
    root = re.sub(r"(\d+)\s+(\d+)\s+R\b", lambda m: "%d 0 R" % copy_object(src, dst, int(m.group(1)), memo), root)
    dst.update_object(new, root)
    for key in ("Rect", "QuadPoints", "InkList", "Vertices", "L", "CL"):
        kind, val = dst.xref_get_key(new, key)
        if kind == "array":
            val = transform_value(val, fpdf)
            if key == "Rect":
                x0, y0, x1, y1 = [float(v) for v in re.findall(NUM, val)]
                val = "[%.3f %.3f %.3f %.3f]" % (min(x0, x1), min(y0, y1), max(x0, x1), max(y0, y1))
            dst.xref_set_key(new, key, val)
    pxref = dst.page_xref(pno_new)
    dst.xref_set_key(new, "P", "%d 0 R" % pxref)
    kind, val = dst.xref_get_key(pxref, "Annots")
    if kind == "xref":
        ax = int(val.split()[0])
        arr = dst.xref_object(ax, compressed=True).strip()
        dst.update_object(ax, arr[:-1] + " %d 0 R]" % new)
    elif kind == "array":
        dst.xref_set_key(pxref, "Annots", val[:-1] + " %d 0 R]" % new)
    else:
        dst.xref_set_key(pxref, "Annots", "[%d 0 R]" % new)


def pdf_mover(src_page, dst_page, f):
    """Turn a move f in page coordinates (top-left origin) into one in raw PDF coordinates."""
    to_page, from_page = src_page.transformation_matrix, ~dst_page.transformation_matrix

    def g(x, y):
        p = pymupdf.Point(x, y) * to_page
        q = pymupdf.Point(*f(p.x, p.y)) * from_page
        return q.x, q.y
    return g


# ------------------------------------------------------------------ the page of notes that could not be placed
def add_set_aside_pages(src_pages, dst, orphans):
    if not orphans:
        return
    w, h = dst[0].rect.width, dst[0].rect.height
    page, y = None, h
    for pno, annot, reason, context in orphans:
        old = src_pages[pno]
        r = annot.rect
        clip = pymupdf.Rect(0, r.y0 - 35, old.rect.width, r.y1 + 35) & old.rect
        pix = old.get_pixmap(clip=clip, dpi=130, annots=True)
        img_w = w - 80
        img_h = img_w * clip.height / clip.width
        if page is None or y + img_h + 70 > h - 50:
            page = dst.new_page(width=w, height=h)
            page.insert_htmlbox(pymupdf.Rect(55, 45, w - 55, 110),
                                "<h3 style='font-family:sans-serif;color:#1f3a5f;margin:0'>%s</h3>"
                                "<p style='font-family:sans-serif;font-size:9pt;color:#555'>Saved %s. The text or "
                                "figure under these notes changed in the update, so they are shown here as they "
                                "were, with the old text around them.</p>" % (MARKER, datetime.date.today()))
            y = 115
        page.insert_htmlbox(pymupdf.Rect(55, y, w - 55, y + 30),
                            "<p style='font-family:sans-serif;font-size:9pt;color:#222;margin:0'><b>Earlier "
                            "version, page %d.</b> %s Near: &#8220;%s&#8221;</p>"
                            % (pno + 1, html.escape(reason), html.escape(context[:150])))
        rect = pymupdf.Rect(40, y + 30, 40 + img_w, y + 30 + img_h)
        page.insert_image(rect, pixmap=pix)
        page.draw_rect(rect, color=(0.8, 0.82, 0.86), width=0.6)
        y = rect.y1 + 22


# ------------------------------------------------------------------ main
def carry(old_path, new_path):
    src = pymupdf.open(old_path)
    skip_old = appendix_pages(src)
    src_pages = [p for p in src]  # PyMuPDF frees a page's annotations with the page, so keep them all loaded
    annots = user_annotations(src_pages, skip_old)
    if not annots and not skip_old:
        return None
    dst = pymupdf.open(new_path)
    # read the old page text with every note removed: a text box's own words must not count as page text
    bare = pymupdf.open(old_path)
    for pno in range(bare.page_count):
        # Drop the page's whole /Annots list at PDF level. Deleting annotations one by one through
        # page.delete_annot can fail with "Annot is not bound to a page" when a page has many of them.
        bare.xref_set_key(bare[pno].xref, "Annots", "null")
    ow, nw = word_list(bare, skip_old), word_list(dst, set())
    oi, ni = image_list(bare, skip_old), image_list(dst, set())
    bare.close()
    old_texts, new_texts = [t for _, _, t in ow], [t for _, _, t in nw]
    positions = {}
    for j, t in enumerate(new_texts):
        positions.setdefault(t, []).append(j)

    moved, redrawn, orphans, rebuild = 0, 0, [], []
    for pno, a in annots:
        r = a.rect
        # 1. mostly on a figure: follow the figure
        figs = [(k, (r & b).get_area()) for k, (p, b, _) in enumerate(oi) if p == pno and r.intersects(b)]
        figs = [(k, s) for k, s in figs if s > 0.3 * max(r.get_area(), 1)]
        if figs:
            k = max(figs, key=lambda t: t[1])[0]
            _, ob, dig = oi[k]
            same = [m for m, (_, _, d) in enumerate(ni) if d == dig]
            if not same:
                orphans.append((pno, a, "The figure under this note was updated.", ""))
                continue
            m = min(same, key=lambda m: abs(m - k))
            pn, nb, _ = ni[m]
            sx, sy = nb.width / ob.width, nb.height / ob.height
            f = lambda x, y, ob=ob, nb=nb, sx=sx, sy=sy: (nb.x0 + (x - ob.x0) * sx, nb.y0 + (y - ob.y0) * sy)  # noqa: E731
            place_raw(src, dst, a, pn, pdf_mover(src_pages[pno], dst[pn], f))
            moved += 1
            continue

        # 2. on or beside text: follow the words
        idx = anchor_words(ow, pno, r)
        context = " ".join(old_texts[i] for i in range(max(0, min(idx or [0]) - 6), min(len(ow), max(idx or [0]) + 7)))
        if not idx:
            orphans.append((pno, a, "There was no text on its page to attach it to.", ""))
            continue
        # Maths and other inline pieces can sit far from their neighbours in the PDF's word order, so the
        # anchor words may form several separate runs. Match each run on its own instead of one long span,
        # which would break as soon as anything (a new figure caption, say) was inserted between them.
        order = sorted(idx)
        runs, run = [], [order[0]]
        for i in order[1:]:
            if i - run[-1] <= 2:
                run.append(i)
            else:
                runs.append(run)
                run = [i]
        runs.append(run)
        pairs = []
        for run in runs:
            lo, hi = run[0], min(run[-1], run[0] + 79)
            j = find_span(old_texts, new_texts, positions, lo, hi)
            if j is not None:
                pairs += [(i, j + i - lo) for i in run if i <= hi]
        if not pairs:
            orphans.append((pno, a, "The text under this note changed.", context))
            continue
        pages = [nw[n][0] for _, n in pairs]
        pn = max(set(pages), key=pages.count)
        on = [(i, n) for i, n in pairs if nw[n][0] == pn]
        dx = statistics.median(nw[n][1].x0 - ow[i][1].x0 for i, n in on)
        dy = statistics.median(nw[n][1].y1 - ow[i][1].y1 for i, n in on)
        spread = max(abs(nw[n][1].x0 - ow[i][1].x0 - dx) + abs(nw[n][1].y1 - ow[i][1].y1 - dy) for i, n in on)
        if len(on) < len(pairs):
            spread = max(spread, 99)  # part of it moved to another page
        if spread <= TOLERANCE or a.type[0] not in MARKUP:
            if spread > TOLERANCE:  # reflowed under a drawing: keep it with the first anchor word
                i0, n0 = on[0]
                dx, dy = nw[n0][1].x0 - ow[i0][1].x0, nw[n0][1].y1 - ow[i0][1].y1
            f = lambda x, y, dx=dx, dy=dy: (x + dx, y + dy)  # noqa: E731
            place_raw(src, dst, a, pn, pdf_mover(src_pages[pno], dst[pn], f))
            moved += 1
        else:
            rebuild.append((a, [nw[n] for _, n in pairs]))

    # highlights on text that now wraps differently: draw them again on the new words
    for a, targets in rebuild:
        by_page = {}
        for p, rect, _ in targets:
            lines = by_page.setdefault(p, [])
            for k, line in enumerate(lines):
                if abs(line.y1 - rect.y1) < 2:
                    lines[k] = line | rect
                    break
            else:
                lines.append(pymupdf.Rect(rect))
        for p, lines in by_page.items():
            page = dst[p]
            na = getattr(page, MARKUP[a.type[0]])(quads=[l.quad for l in lines])
            if a.colors.get("stroke"):
                na.set_colors(stroke=a.colors["stroke"])
            if a.opacity is not None and 0 <= a.opacity < 1:
                na.set_opacity(a.opacity)
            na.set_info(a.info)
            na.update()
        redrawn += 1

    for i in sorted(skip_old):  # set-aside pages from earlier updates stay at the end
        dst.insert_pdf(src, from_page=i, to_page=i)
    add_set_aside_pages(src_pages, dst, orphans)
    tmp = new_path + ".tmp"
    dst.save(tmp, garbage=1, deflate=True)
    dst.close()
    del annots, src_pages
    src.close()
    os.replace(tmp, new_path)
    return moved, redrawn, orphans, len(skip_old)


def main():
    if len(sys.argv) != 3:
        print(__doc__)
        return 1
    res = carry(sys.argv[1], sys.argv[2])
    if res is None:
        return 0
    moved, redrawn, orphans, kept_pages = res
    msg = "    notes carried over: %d in place" % moved
    if redrawn:
        msg += ", %d highlights redrawn on rewrapped text" % redrawn
    if orphans:
        msg += ", %d set aside on the last page (text or figure under them changed)" % len(orphans)
    if kept_pages:
        msg += ", %d earlier set-aside page(s) kept" % kept_pages
    print(msg)
    return 0


if __name__ == "__main__":
    sys.exit(main())
