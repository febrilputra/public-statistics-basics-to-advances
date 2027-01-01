"""Build the reading pages: index.html, reference.html and one NN_chapter/NN_chapter.html per chapter.

    python scripts/reader/build_reader.py          # every chapter, takes a few seconds
    python scripts/reader/build_reader.py 05       # only the chapters whose folder starts with 05 (and index.html)

A chapter page has the short course, the detailed course and the interactive page of that chapter, with two
checkboxes (read, understood) on every chapter, lesson, section and point. The ticks are kept by the browser,
not in these files, so rebuilding never touches them. The lessons (.md) stay the only place where text is written.
Needs only Python. The pages need reader.css, reader.js and katex/ beside this file, and work offline.
"""
import html
import json
import posixpath
import re
import sys
import unicodedata
import zlib
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(HERE))
from markdown_html import Converter  # noqa: E402

LESSON = re.compile(r"^(\d+)-(\d+)-(.+)\.md$")
TASK = re.compile(r"Example|Your turn|Quick check|Key takeaways|Doing it|Formulas|Goal|Steps|Recipe")   # never split into points
BOLD = r"\*\*((?:\$[^$]*\$|[^$*])+)\*\*"
NUMBER = re.compile(r"^\*\*(\d+)\. ((?:\$[^$]*\$|[^$*])+)\*\*")
LEAD = re.compile(r"^\*\*(?!Step |Answer|Check|Output|Careful|Before|In general|\d)((?:\$[^$]*\$|[^$*]){4,160}?[.:?])\*\*")
LONG, VERY_LONG, SMALL = 2500, 4000, 700               # split a section or a numbered point longer than this at its bold first words, but not into tiny pieces


def slug(text, size=48):
    text = re.sub(r"\$[^$]*\$", lambda m: re.sub(r"\\[a-zA-Z]+", "", m[0]), text)
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")[:size].strip("-") or "part"


def mark(text):
    """A short code that changes when the words or the maths change, but not when only spacing or ** change."""
    return format(zlib.crc32(re.sub(r"[\s*_>|-]+", "", text).encode()), "08x")


def blocks(text):
    """Split at blank lines, outside code and $$ maths."""
    out, cur, code, math = [], [], False, False
    for line in text.split("\n"):
        if line.strip().startswith("```"):
            code = not code
        if not code and line.count("$$") % 2:
            math = not math
        if line.strip() or code or math:
            cur.append(line)
        elif cur:
            out.append("\n".join(cur))
            cur = []
    return out + (["\n".join(cur)] if cur else [])


def sections(md):
    """(text before the first ##, [(title, text), ...]), code blocks left alone."""
    parts, code = [["", []]], False
    for line in md.replace("\r\n", "\n").split("\n"):
        if line.lstrip().startswith("```"):
            code = not code
        m = None if code else re.match(r"^## +(.+?) *#*$", line)
        if m:
            parts.append([m[1], []])
        else:
            parts[-1][1].append(line)
    return "\n".join(parts[0][1]), [(t, "\n".join(x)) for t, x in parts[1:]]


def points(title, text):
    """(text before the first point, [(id, title, text, 1 if it is part of a numbered point), ...]); no points when the section is short or a task."""
    if TASK.match(title):
        return text, []
    bl = blocks(text)
    for find in (lambda b: (m := NUMBER.match(b)) and ("p" + m[1], f"{m[1]}. {m[2]}"),
                 lambda b: (m := re.match(r"^### +(.+)", b)) and (slug(m[1], 40), m[1])):
        at = [(i, hit) for i, b in enumerate(bl) if (hit := find(b))]
        if len(at) > 1:
            ends = [i for i, _ in at[1:]] + [len(bl)]
            out = []
            for (i, (key, name)), j in zip(at, ends):
                first, rest = leads(bl[i:j], True) if sum(map(len, bl[i:j])) > VERY_LONG else (bl[i:j], [])
                out.append((key, tidy(name), "\n\n".join(first), 0))
                out += [(f"{key}-{k}", n, x, 1) for k, n, x in rest]
            intro = bl[:at[0][0]]
            if sum(map(len, intro)) > LONG:                            # a long text before point 1 gets its own ticks
                intro, rest = leads(intro, False)
                out = [(k, n, x, 0) for k, n, x in rest] + out
            return "\n\n".join(intro), out
    if len(text) > LONG:
        first, rest = leads(bl, False)
        if len(rest) > 1:
            return "\n\n".join(first), [(k, n, x, 0) for k, n, x in rest]
    return text, []


def tidy(name):
    return name.strip().rstrip(".:")


def leads(bl, inside):
    """(blocks before the first bold lead, [(id, title, text), ...]); inside a numbered point its own first words do not count."""
    first, out, cur, size = [], [], None, 0
    for i, b in enumerate(bl):
        m = LEAD.match(b)
        if m and (size >= SMALL or cur is None and not inside):
            cur, size = [b], 0
            out.append((slug(m[1], 40), tidy(m[1]), cur))
        else:
            (first if cur is None else cur).append(b)
        size += len(b)
    if len(out) > 1 and size < SMALL:                                  # a tiny last piece stays with the one before it
        last = out.pop()
        out[-1][2].extend(last[2])
    return first, [(k, n, "\n\n".join(x)) for k, n, x in out]


class Book:
    def __init__(self):
        readme = (ROOT / "README.md").read_text(encoding="utf-8")
        self.title = re.search(r"^# (.+)", readme, re.M)[1].strip()
        names = dict(re.findall(r"^### Chapter (\d+) - (.+?)\s*$", readme, re.M))
        opener = ROOT / "scripts/interactive/open_pdf.ps1"
        self.link_type = re.search(r"([a-z-]+-notes):", opener.read_text(encoding="utf-8-sig"))[1] if opener.exists() else ""
        self.chapters, self.where = [], {}
        for folder in sorted(ROOT.glob("[0-9][0-9]_*")):
            no = int(folder.name[:2])
            if no == 0:
                continue
            ch = {"n": no, "dir": folder.name, "title": names.get(str(no)) or folder.name[3:].replace("_", " ").capitalize(), "short": [], "detailed": [],
                  "play": (folder / "interactive" / f"{folder.name}.html").exists()}
            for kind in ("short", "detailed"):
                files = [f for f in (folder / f"{kind}_course").glob("*.md") if LESSON.match(f.name)]
                for f in sorted(files, key=lambda f: tuple(map(int, LESSON.match(f.name).groups()[:2]))):
                    a, b, stem = LESSON.match(f.name).groups()
                    ch[kind].append({"path": f, "no": f"{a}.{b}", "key": ("s/" if kind == "short" else "") + stem})
                    self.where[f.relative_to(ROOT).as_posix()] = (folder.name, f"{a}.{b}")
            self.chapters.append(ch)
        keys = [x["key"] for c in self.chapters for k in ("short", "detailed") for x in c[k]]
        assert len(keys) == len(set(keys)), "two lessons have the same name"
        self.tables = sorted(p.relative_to(ROOT).as_posix() for p in (ROOT / "tables").glob("*.md")) if (ROOT / "tables").exists() else []
        self.pages = {"Reference.md": "reference.html", "README.md": "index.html", "00_short_course/README.md": "index.html"}
        self.pages.update({t: t[:-3] + ".html" for t in self.tables})

    def linker(self, source, page):
        """Turn a link written in the lesson `source` into one that works from the html file `page`."""
        here, base = posixpath.dirname(page), posixpath.dirname(source)

        def link(url, image):
            if re.match(r"^[a-z]+:|^#", url):
                return url
            path, _, anchor = url.partition("#")
            path = posixpath.normpath(posixpath.join(base, path))
            to, tail = path, f"#{anchor}" if anchor else ""
            if path in self.where:
                folder, no = self.where[path]
                to, tail = f"{folder}/{folder}.html", f"#{no}"
            elif path in self.pages:
                to = self.pages[path]
            elif m := re.match(r"^(\d\d_[^/]+)/(short|detailed)_course$", path):
                to, tail = f"{m[1]}/{m[1]}.html", f"#{m[2]}"
            return tail if to == page and tail else posixpath.relpath(to, here or ".") + tail
        return link

    def lesson(self, item, page):
        """Fill item with its title and its tree of parts; return its html."""
        md = item["path"].read_text(encoding="utf-8")
        conv = Converter(self.linker(item["path"].relative_to(ROOT).as_posix(), page))
        top, secs = sections(md)
        head = re.search(r"^# +(.+)$", top, re.M)
        inline = lambda s: conv(s, line=True)
        item["title"] = inline(re.sub(r"^(Lesson [\d.]+|Short Course \d+) *[-:] *", "", head[1]))
        clean = lambda s: re.sub(r"\n+ *-{3,} *\n*$", "\n", s.rstrip() + "\n")      # the line between two sections; the page draws its own
        out, seen, tree = [conv(clean(top.replace(head[0], "", 1)))], set(), []

        def once(key):
            name, k = key, 2
            while name in seen:
                name, k = f"{key}-{k}", k + 1
            seen.add(name)
            return name
        for title, text in secs:
            text = clean(text)
            sid = once(slug(title))
            first, pts = points(title, text)
            part = {"i": sid, "t": inline(title)}
            body = conv(first)
            if pts:
                part["p"] = []
                for k, (pid, name, ptext, deep) in enumerate(pts):
                    pid = once(f"{sid}/{pid}")
                    part["p"].append({"i": pid, "t": inline(name), "h": mark((first if k == 0 else "") + ptext), **({"d": 1} if deep else {})})
                    body += f'\n<div class="pt" data-u="{html.escape(pid)}">\n{conv(ptext)}\n</div>'
            else:
                part["h"] = mark(text)
            out.append(f'<section data-u="{html.escape(sid)}">\n<h2>{part["t"]}</h2>\n{body}\n</section>')
            tree.append(part)
        item["parts"] = tree
        return "\n".join(out)

    def tree(self, ch):
        les = lambda x: {"k": x["key"], "no": x["no"], "t": x["title"], "f": x["path"].stem, "s": x["parts"]}
        return {"n": ch["n"], "dir": ch["dir"], "t": html.escape(ch["title"], quote=False), "play": ch["play"],
                "short": [les(x) for x in ch["short"]], "detailed": [les(x) for x in ch["detailed"]]}


def js(data):
    return json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/").replace("<!--", "<\\!--")


def write(name, title, depth, script, body=""):
    up = "../" * depth
    text = (f'<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n'
            f'<title>{html.escape(title, quote=False)}</title>\n<link rel="stylesheet" href="{up}scripts/reader/katex/katex.min.css">\n<link rel="stylesheet" href="{up}scripts/reader/reader.css">\n</head>\n<body>\n'
            f'<p id="wait">This page is not complete in this viewer. Open it in Chrome or Edge: right-click the file and choose Open with.</p>\n{body}\n<script src="{up}scripts/reader/katex/katex.min.js"></script>\n<script>\n{script}\n</script>\n<script src="{up}scripts/reader/reader.js"></script>\n</body>\n</html>\n')
    (ROOT / name).write_text(text, encoding="utf-8", newline="\n")


def main():
    only = sys.argv[1] if len(sys.argv) > 1 else ""
    book = Book()
    brief = [{"n": c["n"], "dir": c["dir"], "t": html.escape(c["title"], quote=False)} for c in book.chapters]
    common = {"repo": ROOT.name, "title": book.title, "link": book.link_type}
    made = 0
    for ch in book.chapters:
        page = f"{ch['dir']}/{ch['dir']}.html"
        bodies = [f'<template data-k="{html.escape(x["key"])}">\n{book.lesson(x, page)}\n</template>' for k in ("short", "detailed") for x in ch[k]]
        if ch["dir"].startswith(only):
            data = js({**common, "page": "chapter", "up": "../", "chapters": brief, "ch": book.tree(ch)})
            write(page, f"{ch['n']}. {ch['title']} | {book.title}", 1, f"const BOOK = {data};", "\n".join(bodies))
            made += 1
    extra = [{"t": "Formula sheet", "u": "formula_sheet/00_febril/formula_sheet.pdf"}] if (ROOT / "formula_sheet/00_febril/formula_sheet.pdf").exists() else []
    for src, out in book.pages.items():
        if out == "index.html" or not (ROOT / src).exists():
            continue
        md = (ROOT / src).read_text(encoding="utf-8")
        name = re.search(r"^# +(.+)$", md, re.M)[1].strip()
        body = Converter(book.linker(src, out))(md)
        gh = lambda t: re.sub(r" ", "-", re.sub(r"[^\w\- ]", "", unicodedata.normalize("NFKD", html.unescape(re.sub(r"<[^>]+>", "", t)).lower().replace("ø", "o"))))      # the anchors GitHub makes, without accents
        body = re.sub(r"<h([1-6])>(.*?)</h\1>", lambda m: f'<h{m[1]} id="{gh(m[2])}">{m[2]}</h{m[1]}>', body, flags=re.S)
        depth = out.count("/")
        write(out, f"{name} | {book.title}", depth, f"const BOOK = {js({**common, 'page': 'text', 'up': '../' * depth})};", f"<main class=\"text\">\n{body}\n</main>")
        extra.append({"t": name, "u": out})
    write("index.html", book.title, 0, f"const BOOK = {js({**common, 'page': 'home', 'up': '', 'extra': extra, 'tree': [book.tree(c) for c in book.chapters]})};")
    leaves = sum(len(s.get("p", [1])) for c in book.chapters for k in ("short", "detailed") for x in c[k] for s in x["parts"])
    print(f"{ROOT.name}: {made} chapter pages, {sum(len(c['short']) + len(c['detailed']) for c in book.chapters)} lessons, {leaves} parts to tick")


if __name__ == "__main__":
    main()
