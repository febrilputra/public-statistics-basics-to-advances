"""Turn the Markdown of the lessons into HTML. Only the standard library is used.

It knows what the lessons use: headings, paragraphs, lists, tables, quotes, code, pictures, links,
bold, italic and $maths$. The maths is left as TeX in <span class="tex"> and <div class="tex">;
KaTeX draws it in the browser when a lesson is opened.
"""
import html
import re

MATH = re.compile(r"(```[\s\S]*?```|`[^`\n]+`|\$\$[\s\S]+?\$\$|\$(?!\s)(?:\\.|[^$\\\n])+?\$)")
ITEM = re.compile(r"^( *)([-*+]|\d{1,9}[.)])( +|$)(.*)$")
FENCE = re.compile(r"^ *(```+|~~~+)\s*([\w+-]*)")
ROW = re.compile(r"^ *\|?[ :]*-+[-| :]*$")
RULE = re.compile(r"^ {0,3}([-*_])( *\1){2,} *$")


class Converter:
    def __init__(self, link=lambda url, image: url):
        self.link, self.math = link, []

    def __call__(self, md, line=False):
        self.math = []
        md = md.replace("\r\n", "\n").replace("\\$", "\ue002")

        def keep(m):
            s = m[0]
            if s[0] == "`":
                return s
            display = s.startswith("$$")
            self.math.append(((s[2:-2] if display else s[1:-1]).replace("\ue002", "\\$"), display))
            return f"\ue000{len(self.math) - 1}\ue001"
        md = "".join(x if x.startswith("```") else re.sub(r"^ *<!--[\s\S]*?-->", "", x, flags=re.M) for x in re.split(r"(^ *```[\s\S]*?```)", md, flags=re.M))
        md = MATH.sub(keep, md)
        out = (self.inline(md) if line else self.blocks(md.split("\n"))).replace("\ue002", "$")
        return re.sub("\ue000(\\d+)\ue001", lambda m: self.tex(int(m[1])), out)

    def tex(self, i):
        tex, display = self.math[i]
        return f'<span class="tex{" d" if display else ""}">{html.escape(tex, quote=False)}</span>'

    # ---- blocks ----
    def starts(self, line, nxt=""):
        item = ITEM.match(line)
        return bool(re.match(r"^ {0,3}(#{1,6} |>)", line) or FENCE.match(line) or RULE.match(line)
                    or item and item[4] and (not item[2][0].isdigit() or item[2][:-1] == "1") or "|" in line and "|" in nxt and ROW.match(nxt))

    def blocks(self, lines, tight=False):
        out, i, n = [], 0, len(lines)
        while i < n:
            line = lines[i]
            if not line.strip():
                i += 1
            elif m := FENCE.match(line):
                pad, j = len(line) - len(line.lstrip()), i + 1
                while j < n and not lines[j].strip().startswith(m[1]):
                    j += 1
                body = "\n".join(re.sub(f"^ {{0,{pad}}}", "", x) for x in lines[i + 1:j])
                out.append(f'<pre><code{f" class={chr(34)}{m[2]}{chr(34)}" if m[2] else ""}>{html.escape(body, quote=False)}\n</code></pre>')
                i = j + 1
            elif m := re.match(r"^ {0,3}(#{1,6}) +(.*?)(?: +#+)? *$", line):
                out.append(f"<h{len(m[1])}>{self.inline(m[2])}</h{len(m[1])}>")
                i += 1
            elif RULE.match(line):
                out.append("<hr>")
                i += 1
            elif re.match(r"^ {0,3}>", line):
                j = i
                while j < n and lines[j].strip() and (re.match(r"^ {0,3}>", lines[j]) or not self.starts(lines[j])):
                    j += 1
                out.append("<blockquote>\n" + self.blocks([re.sub(r"^ {0,3}> ?", "", x) for x in lines[i:j]]) + "\n</blockquote>")
                i = j
            elif (m := ITEM.match(line)) and len(m[1]) < 4:
                i, text = self.list(lines, i)
                out.append(text)
            elif "|" in line and i + 1 < n and "|" in lines[i + 1] and ROW.match(lines[i + 1]):
                i, text = self.table(lines, i)
                out.append(text)
            else:
                j = i + 1
                while j < n and lines[j].strip() and not self.starts(lines[j], lines[j + 1] if j + 1 < n else ""):
                    j += 1
                text = self.inline("\n".join(x.lstrip() for x in lines[i:j]).rstrip())
                out.append(text if tight else f"<p>{text}</p>")
                i = j
        return "\n".join(out)

    def list(self, lines, i):
        first = ITEM.match(lines[i])
        ordered, kind = first[2][0].isdigit(), first[2][-1]
        items, n, loose, blank = [], len(lines), False, False
        while i < n:
            m = ITEM.match(lines[i])
            if not m or len(m[1]) > 3 or m[2][-1] != kind or m[2][0].isdigit() != ordered or RULE.match(lines[i]):
                break
            loose = loose or blank
            width = len(m[1]) + len(m[2]) + (len(m[3]) if 0 < len(m[3]) < 5 else 1)
            body, i, blank = [m[4]], i + 1, False
            fence = FENCE.match(m[4])
            while i < n:
                line = lines[i]
                indent = len(line) - len(line.lstrip())
                if not line.strip():
                    body.append("")
                    blank = True
                elif indent >= width:
                    if blank and not fence:                    # a blank line between two blocks of one item
                        loose = True
                    body.append(line[width:])
                    blank = False
                    if FENCE.match(line):
                        fence = not fence
                elif blank or ITEM.match(line) or self.starts(line):
                    break
                else:
                    body.append(line.lstrip())
                i += 1
            while body and not body[-1]:
                body.pop()
            items.append(body)
        tag = "ol" if ordered else "ul"
        start = f' start="{int(first[2][:-1])}"' if ordered and int(first[2][:-1]) != 1 else ""
        return i, f"<{tag}{start}>\n" + "\n".join(f"<li>{self.blocks(b, not loose)}</li>" for b in items) + f"\n</{tag}>"

    def cells(self, line):
        line = line.strip()
        line = line[1:] if line.startswith("|") else line
        line = line[:-1] if line.endswith("|") and not line.endswith("\\|") else line
        return [c.strip().replace("\\|", "|") for c in re.split(r"(?<!\\)\|", line)]

    def table(self, lines, i):
        head, align = self.cells(lines[i]), []
        for c in self.cells(lines[i + 1]):
            align.append("center" if c[:1] == c[-1:] == ":" else "right" if c.endswith(":") else "left" if c.startswith(":") else "")
        cell = lambda t, k, c: f"<{t}{f' class={chr(34)}{align[k]}{chr(34)}' if k < len(align) and align[k] else ''}>{self.inline(c)}</{t}>"
        rows, i = [], i + 2
        while i < len(lines) and lines[i].strip() and not (self.starts(lines[i]) and not lines[i].lstrip().startswith("|")):
            row = self.cells(lines[i])[:len(head)]
            rows.append("<tr>" + "".join(cell("td", k, c) for k, c in enumerate(row + [""] * (len(head) - len(row)))) + "</tr>")
            i += 1
        top = "".join(cell("th", k, c) for k, c in enumerate(head))
        return i, f'<div class="wide"><table>\n<thead><tr>{top}</tr></thead>\n<tbody>\n' + "\n".join(rows) + "\n</tbody></table></div>"

    # ---- text inside a block ----
    def inline(self, s):
        kept = []

        def keep(x):
            kept.append(x)
            return f"\ue003{len(kept) - 1}\ue004"
        s = re.sub(r"(?<!`)(`+)(?!`)(.+?)(?<!`)\1(?!`)", lambda m: keep(f"<code>{html.escape(m[2].strip() if m[2].strip() else m[2], quote=False)}</code>"), s, flags=re.S)
        s = re.sub(r"\\([!-/:-@\[-`{-~])", lambda m: keep(html.escape(m[1], quote=False)), s)
        s = html.escape(s, quote=False).replace("&amp;nbsp;", "&nbsp;")
        label = r"((?:[^\[\]]|\[[^\[\]]*\])*)"
        url = r"\(((?:[^()\s]|\([^()\s]*\))*)(?:\s+&quot;.*?&quot;|\s+\".*?\")?\)"
        s = re.sub(r"!\[" + label + r"\]" + url, lambda m: keep(
            f'<img src="{html.escape(self.link(html.unescape(m[2]), True))}" alt="{self.plain(m[1], kept)}" loading="lazy">'), s)
        s = re.sub(r"\[" + label + r"\]" + url, lambda m: keep(f'<a href="{html.escape(self.link(html.unescape(m[2]), False))}">') + m[1] + keep("</a>"), s)
        s = re.sub(r"(?<![\w/\"])https?://[^\s<>\ue000-\ue004]+[^\s<>.,;:!?)'\"\ue000-\ue004]", lambda m: keep(f'<a href="{m[0]}">{m[0]}</a>'), s)
        s = re.sub(r"\*\*\*(?=\S)(.+?)(?<=\S)\*\*\*", r"<em><strong>\1</strong></em>", s, flags=re.S)
        s = re.sub(r"\*\*(?=\S)(.+?)(?<=\S)\*\*(?!\*(?!\*))", r"<strong>\1</strong>", s, flags=re.S)
        s = re.sub(r"(?<!\*)\*(?=[^\s*])(.+?)(?<=[^\s*])\*(?!\*)", r"<em>\1</em>", s, flags=re.S)
        s = re.sub(r"(?<![\w_])_(?=[^\s_])(.+?)(?<=[^\s_])_(?![\w_])", r"<em>\1</em>", s, flags=re.S)
        s = re.sub(r"(?: {2,}|\\)\n", "<br>\n", s)
        while "\ue003" in s:
            s = re.sub("\ue003(\\d+)\ue004", lambda m: kept[int(m[1])], s)
        return s

    def plain(self, s, kept):
        s = re.sub("\ue003(\\d+)\ue004", lambda m: re.sub(r"<[^>]+>", "", kept[int(m[1])]), s)
        s = re.sub("\ue000(\\d+)\ue001", lambda m: self.math[int(m[1])][0], s)
        return html.escape(html.unescape(re.sub(r"\*+", "", s)))
