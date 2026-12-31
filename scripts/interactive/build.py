"""Build the interactive chapter pages: one self-contained HTML file per chapter.

    python scripts/interactive/build.py            # every chapter that has interactive/chapter.js
    python scripts/interactive/build.py 04         # only the chapters whose folder starts with 04

Each page is lab.css + lab.js + the extra script (shared) + NN_chapter/interactive/chapter.js (that chapter's graphs and
sliders) and steps.json (its worked solutions, collected from the lessons by build_steps.py) in a single file, so it opens offline with a double-click.

course.json holds the course name, the link type of the "Open in PDF app" buttons and the extra script.
Chapter names come from the README, folder names from the folders.
"""
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]


def course():
    c = json.loads((HERE / "course.json").read_text(encoding="utf-8"))
    names = dict(re.findall(r"^### Chapter (\d+) - (.+)$", (ROOT / "README.md").read_text(encoding="utf-8"), re.M))
    folders = sorted(f for f in ROOT.glob("[0-9][0-9]_*") if int(f.name[:2]))
    c["chapters"] = [{"name": names[str(int(f.name[:2]))].strip(), "dir": f.name,
                      "short": next(f.glob("short_course/0-*.md")).stem} for f in folders]
    return c


def main():
    only = sys.argv[1] if len(sys.argv) > 1 else ""
    info = course()
    css, lab, extra = ((HERE / n).read_text(encoding="utf-8") for n in ("lab.css", "lab.js", info.pop("extra")))
    lab = f"const COURSE = {json.dumps(info, ensure_ascii=False)};\n{lab}\n{extra}"
    for src in sorted(ROOT.glob("[0-9][0-9]_*/interactive/chapter.js")):
        folder = src.parents[1].name
        if not folder.startswith(only):
            continue
        found = src.with_name("steps.json")
        steps = json.dumps(json.loads(found.read_text(encoding="utf-8")), ensure_ascii=False).replace("</", "<\\/") if found.exists() else "{}"
        page = (f'<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n'
                f'<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>{folder}</title>\n'
                f"<style>\n{css}</style>\n</head>\n<body>\n<script>\nconst STEPS = {steps};\n{lab}\n{src.read_text(encoding='utf-8')}</script>\n</body>\n</html>\n")
        out = src.with_name(f"{folder}.html")
        out.write_text(page, encoding="utf-8", newline="\n")
        print("wrote", out.relative_to(ROOT))


if __name__ == "__main__":
    main()
