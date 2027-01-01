#!/usr/bin/env python3
"""Dựng lại các trang game và danh sách offline từ index.html.

Chạy sau MỖI lần sửa index.html, js/ hoặc css/:

    python3 tools/build.py

Script làm 3 việc:
  1. Gắn ?v=<mã băm nội dung> cho mọi file js/css -> sửa file nào, máy người chơi tải lại đúng file đó.
  2. Sinh jump/, sky/, ... /index.html từ index.html -> mọi trang luôn chạy cùng một bản code.
  3. Cập nhật VERSION và danh sách file lưu offline trong sw.js.

KHÔNG sửa tay các file */index.html: lần build sau sẽ ghi đè.
"""
import hashlib
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent

# thư mục: (tên trang, các nút tự bấm khi mở trang)
PAGES = {
    "jump": ("Sky Jump", ['#gtype [data-g="classic"]', '#menu [data-a="pick"]']),
    "sky": ("Falling Sky", ['#gtype [data-g="sky"]', '#menu [data-a="pick"]']),
    "deep": ("Sky Deep", ['#gtype [data-g="deep"]', '#menu [data-a="pick"]']),
    "caro": ("Cờ caro 3×3", ['#thinkBox [data-n="3"]']),
    "gomoku": ("Cờ caro 15×15", ['#thinkBox [data-n="15"]']),
    "covua": ("Cờ vua", ["#thinkBox [data-cv]"]),
    "cotuong": ("Cờ tướng", ["#thinkBox [data-xq]"]),
    "covuatuong": ("Cờ Tướng × Cờ Vua", ["#thinkBox [data-mx]"]),
    "uno": ("UNO", ["#thinkBox [data-uno]"]),
}

STATIC = ["./", "./index.html", "./bye.html", "./manifest.json", "./icon-192.png",
          "./fonts/patrick-hand-latin-400-normal.woff2", "./fonts/patrick-hand-vietnamese-400-normal.woff2",
          "./icon-512.png", "./icon-mx-192.png", "./icon-mx-512.png", "./thumbnail.png"]

REF = re.compile(r'((?:src|href)=")((?:js|css)/[^"?]+)(?:\?v=[^"]*)?(")')

LAUNCH = (
    '<script>(function(){var S=%s,t0=Date.now(),done=0,h=document.documentElement;'
    'function q(s){return document.querySelector(s)}function end(){h.classList.remove("launching")}'
    'function run(i){if(i>=S.length){setTimeout(end,500);return}var b=q(S[i]);if(b)b.click();'
    'setTimeout(function(){run(i+1)},150)}function tick(){if(done)return;var ok=!!q("#hub");'
    'for(var i=0;i<S.length;i++)if(!q(S[i]))ok=false;if(ok){done=1;run(0)}else if(Date.now()-t0>15000)'
    '{done=1;end()}else setTimeout(tick,100)}h.classList.add("launching");'
    'if(document.readyState==="complete")setTimeout(tick,50);else addEventListener("load",'
    'function(){setTimeout(tick,50)});})();</script>\n'
)


def digest(data):
    return hashlib.sha1(data).hexdigest()[:8]


def read(path):
    return (ROOT / path).read_text(encoding="utf-8")


def write(path, text):
    target = ROOT / path
    target.parent.mkdir(exist_ok=True)
    target.write_text(text, encoding="utf-8", newline="\n")


def stamp(match):
    path = ROOT / match.group(2)
    if not path.is_file():
        sys.exit("Thiếu file: " + match.group(2))
    return "%s%s?v=%s%s" % (match.group(1), match.group(2), digest(path.read_bytes()), match.group(3))


def replace_once(text, old, new):
    if old not in text:
        sys.exit("Không tìm thấy trong index.html: " + old)
    return text.replace(old, new, 1)


def game_page(index, folder, name, selectors):
    title = name + " - Bimbimbambam"
    page = replace_once(index, "<!--SPLIT-DONE-->", '<!--SPLIT-DONE--><!--game-page-->')
    page = replace_once(page, '<meta charset="utf-8">', '<meta charset="utf-8">\n<base href="../">')
    page = replace_once(page, '<style id="noFlashCss">',
                        '<style>html.launching #menu{visibility:hidden!important}</style>\n<style id="noFlashCss">')
    page = replace_once(page, '<meta property="og:title" content="Bimbimbambam">',
                        '<meta property="og:title" content="%s">' % title)
    page = re.sub(r'(<meta property="og:url" content="[^"]*/)">', r'\g<1>%s/">' % folder, page, count=1)
    page = replace_once(page, "<title>Bimbimbambam</title>", "<title>%s</title>" % title)
    script = LAUNCH % json.dumps(selectors, ensure_ascii=False, separators=(",", ":"))
    return replace_once(page, "</body>", script + "</body>")


def main():
    index = REF.sub(stamp, read("index.html"))
    write("index.html", index)

    for folder, (name, selectors) in PAGES.items():
        write(folder + "/index.html", game_page(index, folder, name, selectors))

    assets = []
    for match in REF.finditer(index):
        url = "./" + match.group(0).split('"')[1]
        if url not in assets:
            assets.append(url)
    core = STATIC + ["./%s/" % f for f in PAGES] + assets
    block = "const CORE = [\n" + ",\n".join("  '%s'" % u for u in core) + "\n];"

    sw = read("sw.js")
    sw, n = re.subn(r"const CORE = \[.*?\n\];", lambda m: block, sw, count=1, flags=re.S)
    if n != 1:
        sys.exit("Không tìm thấy danh sách CORE trong sw.js")
    sw = re.sub(r"const VERSION = '[^']*';", "const VERSION = '';", sw, count=1)
    seed = sw + "".join((ROOT / p / "index.html").read_text(encoding="utf-8") for p in PAGES) + index
    seed += "".join((ROOT / f).read_text(encoding="utf-8") for f in ("bye.html", "manifest.json"))
    sw = sw.replace("const VERSION = '';", "const VERSION = 'v-%s';" % digest(seed.encode("utf-8")), 1)
    write("sw.js", sw)
    print("Xong: %d trang, %d file lưu offline." % (len(PAGES) + 1, len(core)))


if __name__ == "__main__":
    main()
