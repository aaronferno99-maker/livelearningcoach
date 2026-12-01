"""Turns a unit .docx into the flip textbook used by the Tamil portal.
Usage: python3 content/build_book.py <unit.docx> <out-folder-name> "<Unit title>"
Writes content/<out>/book.json and content/<out>/img*.jpg (images shrunk for phones).
Answer keys ("Answer key: ...") are left out, because the answers are checked in the quizzes."""
import json, os, re, subprocess, sys, tempfile
from bs4 import BeautifulSoup
from PIL import Image

src, out, title = sys.argv[1], sys.argv[2], sys.argv[3]
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), out)
os.makedirs(root, exist_ok=True)
tmp = tempfile.mkdtemp()
subprocess.run(["pandoc", src, "-t", "html", f"--extract-media={tmp}", "-o", os.path.join(tmp, "u.html")], check=True)
soup = BeautifulSoup(open(os.path.join(tmp, "u.html"), encoding="utf-8").read(), "html.parser")

H2 = re.compile(r"^(Model Text|Vocabulary Development|Outcome-Based|Practical Activity|Part [IVX]+\.|\d+\. Activity-specific|UNIT )", re.I)
blocks, imgn = [], 0
def text(el): return re.sub(r"\s+", " ", el.get_text(" ", strip=True)).strip()
def inline(el):
    """keep bold and italics only"""
    h = ""
    for c in el.children:
        if getattr(c, "name", None) in ("strong", "b"): h += "<b>" + esc(c.get_text()) + "</b>"
        elif getattr(c, "name", None) in ("em", "i"): h += "<i>" + esc(c.get_text()) + "</i>"
        elif getattr(c, "name", None): h += inline(c)
        else: h += esc(str(c))
    return re.sub(r"\s+", " ", h).strip()
def esc(s): return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")

for el in soup.children:
    n = getattr(el, "name", None)
    if not n: continue
    if n == "p":
        img = el.find("img")
        if img is not None:
            imgn += 1; name = f"img{imgn}.jpg"
            p = img["src"]; p = p if os.path.isabs(p) else os.path.join(tmp, p)
            im = Image.open(p).convert("RGB"); im.thumbnail((900, 900)); im.save(os.path.join(root, name), quality=80, optimize=True)
            blocks.append({"t": "img", "src": name, "w": im.width, "h": im.height}); continue
        t = text(el)
        if not t or re.match(r"^Answer key\s*:", t, re.I): continue
        if el.find("em") and text(el.find("em")) == t and blocks and blocks[-1]["t"] == "img":
            blocks[-1]["cap"] = t; continue
        strong = el.find("strong")
        if strong and text(strong) == t and len(t) < 110:
            if t.upper().startswith("UNIT "): blocks.append({"t": "h1", "x": t})
            elif H2.match(t): blocks.append({"t": "h2", "x": t})
            else: blocks.append({"t": "h3", "x": t})
            continue
        m = re.match(r"^(Manager|Secretary)\s*:\s*(.+)$", t)
        if m: blocks.append({"t": "say", "who": m.group(1), "x": m.group(2)}); continue
        blocks.append({"t": "p", "h": inline(el)})
    elif n in ("ul", "ol"):
        items = [inline(li.find("p") or li) for li in el.find_all("li", recursive=False)]
        blocks.append({"t": n, "items": items})
    elif n == "table":
        rows = [[text(c) for c in tr.find_all(["td", "th"])] for tr in el.find_all("tr")]
        rows = [r for r in rows if any(r)]
        if not rows: continue
        head = rows[0]
        if [h.lower() for h in head[:1]] == ["word or expression"]:
            for r in rows[1:]: blocks.append({"t": "vocab", "w": r[0], "m": r[1], "e": r[2] if len(r) > 2 else ""})
        else:
            # long tables are split into chunks so that they fit on a page
            body = rows[1:]
            for i in range(0, len(body), 6): blocks.append({"t": "table", "head": head, "rows": body[i:i + 6]})
    elif n == "div":
        for c in el.find_all("p"): blocks.append({"t": "p", "h": inline(c)})

# a cover page
book = {"title": title, "blocks": blocks}
json.dump(book, open(os.path.join(root, "book.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print(len(blocks), "blocks,", imgn, "images ->", root)
