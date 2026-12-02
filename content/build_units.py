"""Turns the Units I-V book (.docx with real headings) into flip textbooks for the Tamil portal.
Usage: python3 content/build_units.py <Units_I-V.docx> 2 3 4 5
Writes content/unit<N>/book.json and content/unit<N>/img*.jpg for each unit number given.
Blank answer lines (______) are left out; students answer in the quizzes and tasks."""
import json, os, re, subprocess, sys, tempfile
from bs4 import BeautifulSoup
from PIL import Image

ROMAN = {1: "I", 2: "II", 3: "III", 4: "IV", 5: "V"}
TITLES = {1: "Professional Communication", 2: "Creative Communication", 3: "Historical and Cultural Discourse",
          4: "Media and Digital Communication", 5: "Public Speaking and Debate"}
SPEAKERS = ["Ananya", "Kavin", "Anitha", "Bala", "Charan", "Divya", "Ezhil", "Farah", "All",
            "Student", "Teacher", "ANBU", "KUMAR"]
SAY = re.compile(r"^(" + "|".join(SPEAKERS) + r")\s*:\s*(.+)$")
BLANK = re.compile(r"^[\s_.\-–*]*$")
HERE = os.path.dirname(os.path.abspath(__file__))

def esc(s): return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
def text(el): return re.sub(r"\s+", " ", el.get_text(" ", strip=True)).strip()
def inline(el):
    """keep bold and italics only"""
    h = ""
    for c in el.children:
        n = getattr(c, "name", None)
        if n in ("strong", "b"): h += "<b>" + esc(c.get_text()) + "</b>"
        elif n in ("em", "i"): h += "<i>" + esc(c.get_text()) + "</i>"
        elif n == "img": continue
        elif n: h += inline(c)
        else: h += esc(str(c))
    h = re.sub(r"\s+", " ", h).strip()
    h = re.sub(r"_{4,}[_\s]*", "______ ", h).strip()          # blanks to fill in keep one line
    h = re.sub(r"([?.:!”\"])\s*(______\s*)+$", r"\1", h)     # answer lines after a question are left out
    return re.sub(r"<(b|i)>\s*</\1>", "", h)

def numeral(k, typ):
    if typ in ("a", "A"): c = "abcdefghijklmnopqrstuvwxyz"[k - 1]; return c.upper() if typ == "A" else c
    r = ""
    for v, sym in ((10, "X"), (9, "IX"), (5, "V"), (4, "IV"), (1, "I")):
        while k >= v: r += sym; k -= v
    return r if typ == "I" else r.lower()

def build(soup_els, n, tmp):
    root = os.path.join(HERE, f"unit{n}"); os.makedirs(root, exist_ok=True)
    for f in os.listdir(root):
        if f.startswith("img"): os.remove(os.path.join(root, f))
    blocks, who_ix, imgn = [], {}, [0]

    def img(im_el):
        p = im_el["src"]; p = p if os.path.isabs(p) else os.path.join(tmp, p)
        imgn[0] += 1; name = f"img{imgn[0]}.jpg"
        im = Image.open(p).convert("RGB"); im.thumbnail((900, 900)); im.save(os.path.join(root, name), quality=80, optimize=True)
        blocks.append({"t": "img", "src": name, "w": im.width, "h": im.height})

    def para(el, in_box=False):
        for im in el.find_all("img"): img(im)
        t = text(el)
        if BLANK.match(t): return
        # a short plain line right after a picture is its caption
        if blocks and blocks[-1]["t"] == "img" and "cap" not in blocks[-1] and len(t) < 90 and ":" not in t and t.endswith("."):
            blocks[-1]["cap"] = t; return
        m = SAY.match(t)
        if m:
            w = m.group(1).title() if m.group(1).isupper() else m.group(1)
            who_ix.setdefault(w, len(who_ix))
            blocks.append({"t": "say", "who": w, "c": who_ix[w], "x": re.sub(r"\s*_{4,}.*$", "", m.group(2))}); return
        strong = el.find("strong")
        if strong and text(strong) == t and len(t) < 110:
            blocks.append({"t": "h3", "x": t}); return
        if in_box and re.match(r"^Example\s*:", t):
            blocks.append({"t": "h3", "x": t}); return
        h = inline(el)
        if h and re.match(r"^[a-z][a-z ]*$", h) and blocks and blocks[-1]["t"] == "p":   # a line broken in the middle
            blocks[-1]["h"] += " " + h; return
        if h: blocks.append({"t": "p", "h": h})

    def lst(el):
        items = []
        for li in el.find_all("li", recursive=False):
            inner = li.find(["ul", "ol"])
            first = li.find("p") or li
            h = inline(first) if first is not li else inline(li)
            if inner is not None and first is li:
                h = inline(BeautifulSoup("".join(str(c) for c in li.children if getattr(c, "name", None) not in ("ul", "ol")), "html.parser"))
            if inner is not None:
                sub = [inline(x.find("p") or x) for x in inner.find_all("li", recursive=False)]
                h = (h + "<br>" if h else "") + "<br>".join("· " + s for s in sub if s)
            for im in li.find_all("img"): img(im)
            if h and not BLANK.match(re.sub(r"<[^>]+>", "", h)): items.append(h)
        if not items: return
        b = {"t": el.name, "items": items}
        if el.name == "ol" and el.get("start"):
            try: b["start"] = int(el["start"])
            except ValueError: pass
        if el.name == "ol" and el.get("type") in ("I", "i", "a", "A"):   # I. II. III. exercise headings
            k0 = b.get("start", 1)
            for j, it in enumerate(items): blocks.append({"t": "p", "h": f"<b>{numeral(k0 + j, el['type'])}.</b> " + it})
            return
        # a list that continues the one just before it (pandoc splits numbered questions around answer lines)
        prev = blocks[-1] if blocks else None
        if prev and prev["t"] == b["t"] == "ol" and b.get("start", 1) == (prev.get("start", 1) + len(prev["items"])):
            prev["items"] += items; return
        blocks.append(b)

    def table(el):
        rows = [[text(c) for c in tr.find_all(["td", "th"])] for tr in el.find_all("tr")]
        rows = [r for r in rows if any(r)]
        if len(rows) <= 1 and (el.find("img") or (rows and len(rows[0]) == 1)):
            # a boxed example: picture and paragraphs inside one cell
            cell = el.find(["td", "th"])
            if rows and len(rows[0]) == 1 and len(rows[0][0].split()) <= 8 and not el.find("img") and len(el.find_all("p")) <= 1:
                blocks.append({"t": "p", "h": "<b>Word box:</b> " + esc(rows[0][0])}); return
            for c in cell.children:
                nm = getattr(c, "name", None)
                if nm in ("h2", "h3", "h4"):
                    for im in c.find_all("img"): img(im)
                    if text(c): blocks.append({"t": "h3", "x": text(c)})
                elif nm == "p": para(c, in_box=True)
                elif nm in ("ul", "ol"): lst(c)
            return
        if not rows: return
        head = [h.strip() for h in rows[0]]
        low = [h.lower() for h in head]
        wcol = next((i for i, h in enumerate(low) if h in ("word or expression", "vocabulary")), None)
        if wcol is not None and "meaning" in low:
            mcol = low.index("meaning"); ecol = next((i for i, h in enumerate(low) if h.startswith("example")), None)
            for r in rows[1:]:
                if len(r) > mcol: blocks.append({"t": "vocab", "w": r[wcol], "m": r[mcol], "e": r[ecol] if ecol is not None and len(r) > ecol else ""})
            return
        while head and not head[-1] and all(len(r) >= len(head) and not r[len(head) - 1] for r in rows[1:]):   # empty last column
            head = head[:-1]; rows = [r[:len(head)] for r in rows]
        body = [r[:len(head)] + [""] * (len(head) - len(r)) for r in rows[1:]]
        for i in range(0, len(body), 6): blocks.append({"t": "table", "head": head, "rows": body[i:i + 6]})

    for el in soup_els:
        nm = el.name
        if nm == "h1": blocks.append({"t": "h1", "x": f"UNIT {ROMAN[n]}: {TITLES[n]}"})
        elif nm == "h2": blocks.append({"t": "h2", "x": text(el)})
        elif nm in ("h3", "h4"):
            for im in el.find_all("img"): img(im)
            if text(el): blocks.append({"t": "h3", "x": text(el)})
        elif nm == "p": para(el)
        elif nm in ("ul", "ol"): lst(el)
        elif nm == "table": table(el)
        elif nm in ("blockquote", "div"):
            for c in el.children:
                cn = getattr(c, "name", None)
                if cn == "p": para(c)
                elif cn in ("ul", "ol"): lst(c)
                elif cn == "table": table(c)
    title = f"Unit {ROMAN[n]}: {TITLES[n]}"
    json.dump({"title": title, "blocks": blocks}, open(os.path.join(root, "book.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print(title, ":", len(blocks), "blocks,", imgn[0], "pictures, speakers:", list(who_ix))

if __name__ == "__main__":
    src, units = sys.argv[1], [int(x) for x in sys.argv[2:]]
    tmp = tempfile.mkdtemp()
    subprocess.run(["pandoc", src, "-t", "html", f"--extract-media={tmp}", "-o", os.path.join(tmp, "u.html")], check=True)
    soup = BeautifulSoup(open(os.path.join(tmp, "u.html"), encoding="utf-8").read(), "html.parser")
    els = [e for e in soup.children if getattr(e, "name", None)]
    starts = [i for i, e in enumerate(els) if e.name == "h1" and re.match(r"UNIT\s+([IVX]+)", text(e))]
    for k, s in enumerate(starts):
        num = {"I": 1, "II": 2, "III": 3, "IV": 4, "V": 5}[re.match(r"UNIT\s+([IVX]+)", text(els[s])).group(1)]
        if num in units: build(els[s:starts[k + 1] if k + 1 < len(starts) else len(els)], num, tmp)
