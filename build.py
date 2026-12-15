"""Build game thành một file index.html duy nhất.

    python3 build.py

1. Sinh src/js/data/game-data.js từ data/song-an-game-data.json
2. Gộp mọi file CSS và JS cục bộ trong src/index.html vào index.html ở thư mục gốc
   (thư viện three.js vẫn tải từ CDN)
"""
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).parent
SRC = ROOT / "src"


def build_data():
    data = json.loads((ROOT / "data" / "song-an-game-data.json").read_text(encoding="utf-8"))
    js = "// File sinh tự động từ data/song-an-game-data.json bởi build.py. Đừng sửa tay.\n"
    js += "const GAME_DATA = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n"
    (SRC / "js" / "data" / "game-data.js").write_text(js, encoding="utf-8")


def inline_assets(html: str) -> str:
    def css(match):
        return "<style>\n" + (SRC / match.group(1)).read_text(encoding="utf-8") + "</style>"

    def js(match):
        code = (SRC / match.group(1)).read_text(encoding="utf-8")
        return "<script>\n" + code.replace("</script", "<\\/script") + "</script>"

    html = re.sub(r'<link rel="stylesheet" href="(css/[^"]+)">', css, html)
    html = re.sub(r'<script src="(js/[^"]+)"></script>', js, html)
    return html


if __name__ == "__main__":
    build_data()
    page = inline_assets((SRC / "index.html").read_text(encoding="utf-8"))
    (ROOT / "index.html").write_text(page, encoding="utf-8")
    print("Đã tạo index.html")
