"""Collect the step-by-step solutions of the lessons for the interactive pages.

    python scripts/interactive/build_steps.py            # every chapter with interactive/chapter.js
    python scripts/interactive/build_steps.py 04         # only the chapters whose folder starts with 04
    python scripts/interactive/build.py                  # then rebuild the pages

It reads every "*Step 1. ...*" solution from the lesson .md files of a chapter and writes them to
NN_chapter/interactive/steps.json. The lessons stay the only place where the solutions are written.
The maths becomes MathML, so the pages still open offline. Headless Chrome does this once, with
marked.js and KaTeX from cdn.jsdelivr.net, so this script needs an internet connection.
Set CHROME to the chrome.exe path if Chrome is not in the default location.
"""
import base64
import html
import json
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
CHROME = os.environ.get("CHROME", "C:/Program Files/Google/Chrome/Application/chrome.exe")
STEP = re.compile(r"^\s*(\*\*?)Step (\d+)[.:,]")
TASK = ("Example", "Your turn", "Quick check")                       # sections that start with a question

PAGE = r"""<!doctype html><meta charset="utf-8">
<script src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/marked@12.0.2/marked.min.js"></script>
<body><script>
const DOCS = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob('@@'), c => c.charCodeAt(0))));
const render = md => {
  const math = [];
  const text = md.replace(/`[^`\n]+`|\$\$[\s\S]+?\$\$|\$(?!\s)(?:\\.|[^$\\\n])+?\$/g, m => {
    if (m[0] === '`') return m;
    const display = m.startsWith('$$'); math.push([display ? m.slice(2, -2) : m.slice(1, -1), display]); return 'KATEXPH' + (math.length - 1) + 'X'; });
  return marked.parse(text).replace(/KATEXPH(\d+)X/g, (_, i) => katex.renderToString(math[i][0], {displayMode: math[i][1], output: 'mathml', throwOnError: false, strict: false})
    .replace(/<annotation[\s\S]*?<\/annotation>/g, '').replace(/<\/?semantics>/g, '').replace(/^<span class="katex">([\s\S]*)<\/span>$/, '$1')
    .replace(/<menclose notation="box">/g, '<mrow class="bx">').replace(/<\/menclose>/g, '</mrow>').replace(/ xmlns="[^"]*"/g, '')
    .replace(/<mo[^>]*>∣<\/mo>/g, '<mo stretchy="false" lspace="0" rspace="0">|</mo>')
    .replace(/(<mo[^>]*>[^<)\]}|!′]*<\/mo>(?:<mspace[^>]*>(?:<\/mspace>)?)*)<mo>−<\/mo>/g, '$1<mo form="prefix">−</mo>')        // a minus sign, not a subtraction
    .replace(/<mo>\u2061<\/mo>(?!<mo|<mspace|<mrow><mo|<\/)/g, '$&<mspace width="0.17em"></mspace>')                                          // a gap after sin, cos, ln
    .replace(/<(msu[pb]|munder)><mrow><mi>[a-z]{2,}<\/mi><mo>\u2061<\/mo><\/mrow>(?:<m[ni][^>]*>[^<]*<\/m[ni]>|<mrow>(?:(?!<mrow).)*?<\/mrow>)<\/\1>(?=<m(?!o|space))/g, '$&<mspace width="0.17em"></mspace>')   // sin²x
    .replace(/(<\/(?:mi|mn|msup|msub|mfrac|msqrt|mrow)>|<mo[^>]*>[)\]|]<\/mo>)(?=<mi>[a-z]{2,}<\/mi><mo>\u2061|<msu[pb]><mi>[a-z]{2,}<\/mi>|<msu[pb]><mrow><mi>[a-z]{2,}<\/mi><mo>\u2061)/g, '$1<mspace width="0.17em"></mspace>')).trim(); };   // and before it
const tidy = s => {                                                  // y′ with the mark beside the letter, and a clear line for a mean
  const box = document.createElement('template'); box.innerHTML = s; const make = n => document.createElementNS('http://www.w3.org/1998/Math/MathML', n), prime = e => e && e.localName === 'mo' && /^[′″‴]+$/.test(e.textContent);
  for (const e of [...box.content.querySelectorAll('msup, msubsup')].reverse()) {
    const up = e.lastElementChild, marks = prime(up) ? [up] : up.localName === 'mrow' ? [...up.children].slice(0, [...up.children].findIndex(x => !prime(x)) + 1 || 99).filter(prime) : [];
    if (!marks.length) continue; const row = make('mrow'), rest = up !== marks[0] && up.children.length > marks.length;
    e.before(row); if (e.localName === 'msubsup') { const sub = make('msub'); sub.append(e.children[0], e.children[0]); row.append(sub); } else row.append(e.children[0]);
    marks.forEach(m => { m.setAttribute('lspace', '0'); m.setAttribute('rspace', '0'); row.append(m); });
    if (rest) { const sup = make('msup'); row.before(sup); sup.append(row, up); } e.remove(); }
  for (const e of box.content.querySelectorAll('mover')) if (e.children[1].textContent === 'ˉ') { const row = make('mrow'); row.setAttribute('class', 'ov'); row.append(e.children[0]); e.replaceWith(row); }
  return box.innerHTML; };
const pre = document.createElement('pre'); pre.id = 'out'; pre.textContent = JSON.stringify(DOCS.map(render).map(tidy)); document.body.append(pre);
</script>"""


def blocks(text):
    """Paragraphs, lists, equations and code blocks, split at blank lines."""
    out, cur, code, math = [], [], False, False
    for line in text.replace("\r\n", "\n").split("\n"):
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


def plain(md):
    """Links lead to files beside the lesson, so only their text is kept."""
    return re.sub(r"(?<!!)\[([^\]]+)\]\([^)]+\)", r"\1", md)


def solutions(path):
    """[{name, q, s: [[title, body], ...]}] with Markdown texts: q is what comes before step 1."""
    found, sec, task, lead, sol, label = [], "", [], [], None, ""
    for b in blocks(path.read_text(encoding="utf-8")):
        first = b.lstrip()
        step = STEP.match(b)
        if first.startswith("#"):
            sec, task, lead, sol, label = first.lstrip("# ").strip(), [], [], None, ""
        elif first.startswith(("![", "```", "<!--")) or re.fullmatch(r"-{3,}", first):
            sol, lead = None, []
        elif step:
            mark, no = step[1], int(step[2])
            if no == 1 or sol is None:
                if no != 1:
                    continue
                sol = {"sec": sec, "label": label, "task": task if sec in TASK else [], "lead": lead, "s": []}
                found.append(sol)
                lead = []
            end = re.match(r"\*+(?:\$[^$]*\$|[^$*])+", first).end()       # the title is the marked part; a * inside maths does not end it
            title = re.sub(r"^Step \d+[.:,]\s*", "", first[len(mark):end])
            rest = first[end + len(mark):].strip()
            sol["s"].append([title[:1].upper() + title[1:], [rest] if rest else []])
        elif first.startswith("**") and not re.match(r"\*\*(Check|Careful|Before calculating)", first) or re.match(r"\d+\. ", first) and sol is None:
            sol = None
            if first.startswith("**Answer"):
                if not lead and not task:
                    task = []
                rest = first.split("**", 2)[2].strip()
                task, lead = task + lead, [rest] if rest else []
            else:
                name = re.match(r"\*\*(.+?)\*\*", first)
                part = re.fullmatch(r"\(?(\w+)[.)]", name[1]) if name else None
                if name:
                    label = f"Part {part[1]}" if part else name[1].rstrip(".:")
                lead = [b]
        elif sol:
            sol["s"][-1][1].append(b)
        elif sec in TASK and not lead and not label:
            task = task + [b] if not first.startswith("**Before") else task
        else:
            lead = lead + [b]
    out = []
    for f in found:
        if len(f["s"]) < 2:
            continue
        name = f["sec"] if f["sec"] in TASK else ""
        label = re.sub(r"^Your turn$|^Example$|^\d+\. ", "", f["label"])
        lead = [re.sub(r"^\*\*\d+\. ", "**", x) for x in f["lead"]]        # the number of the point means nothing here
        out.append({"name": ": ".join(x for x in (name, label) if x) or f["sec"],
                    "q": plain("\n\n".join(f["task"] + lead)), "s": [[plain(t), plain("\n\n".join(x))] for t, x in f["s"]]})
    return out


def render(texts):
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
        page = Path(tmp, "steps.html")
        page.write_text(PAGE.replace("@@", base64.b64encode(json.dumps(texts).encode()).decode()), encoding="utf-8")
        run = subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--virtual-time-budget=20000", f"--user-data-dir={tmp}/profile",
                              "--dump-dom", page.as_uri()], capture_output=True, encoding="utf-8")
    got = re.search(r'<pre id="out">(.*?)</pre>', run.stdout, re.S)
    if not got:
        sys.exit("Chrome could not render the maths (is there an internet connection?)")
    return json.loads(html.unescape(got[1]))


def main():
    only = sys.argv[1] if len(sys.argv) > 1 else ""
    pages, texts = [], []
    put = lambda md: texts.append(md) or len(texts) - 1
    for src in sorted(ROOT.glob("[0-9][0-9]_*/interactive/chapter.js")):
        folder = src.parents[1]
        if not folder.name.startswith(only):
            continue
        data = {}
        for md in sorted(folder.glob("detailed_course/*.md")) + sorted(folder.glob("short_course/*.md")):
            sols = solutions(md)
            if sols:
                data[md.stem] = [{"name": put(x["name"]), "q": put(x["q"]), "s": [[put(t), put(b)] for t, b in x["s"]]} for x in sols]
        pages.append((src.with_name("steps.json"), data))
    done = render(texts) if texts else []
    inline = lambda i: re.sub(r"^<p>(.*)</p>$", r"\1", done[i], flags=re.S)
    for out, data in pages:
        for sols in data.values():
            for x in sols:
                x.update(name=inline(x["name"]), q=done[x["q"]], s=[[inline(t), done[b]] for t, b in x["s"]])
        if data:
            out.write_text(json.dumps(data, ensure_ascii=False, indent=0) + "\n", encoding="utf-8", newline="\n")
        elif out.exists():
            out.unlink()
        print(out.parents[1].name, sum(map(len, data.values())), "solutions")


if __name__ == "__main__":
    main()
