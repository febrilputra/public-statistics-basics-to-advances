"""Draw the picture of the formula sheet that the README shows.

    python scripts/formula_sheet_preview.py

Puts pages 1 and 2 of formula_sheet/00_febril/formula_sheet.pdf side by side in
formula_sheet_preview.png next to it. Needs PyMuPDF (pip install pymupdf) and Pillow.
"""
from pathlib import Path

import pymupdf
from PIL import Image

HERE = Path(__file__).resolve().parents[1] / "formula_sheet" / "00_febril"
GAP, EDGE = 24, "#C9D1DA"


def main():
    with pymupdf.open(HERE / "formula_sheet.pdf") as pdf:
        pages = []
        for page in list(pdf)[:2]:
            p = page.get_pixmap(dpi=110)
            pages.append(Image.frombytes("RGB", (p.width, p.height), p.samples))
    w, h = pages[0].size
    sheet = Image.new("RGB", (len(pages) * (w + 2) + GAP * (len(pages) - 1), h + 2), "white")
    for i, im in enumerate(pages):
        x = i * (w + 2 + GAP)
        sheet.paste(Image.new("RGB", (w + 2, h + 2), EDGE), (x, 0))
        sheet.paste(im, (x + 1, 1))
    out = HERE / "formula_sheet_preview.png"
    sheet.quantize(128, dither=Image.Dither.NONE).save(out, optimize=True)
    print(f"wrote {out.name} ({out.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
