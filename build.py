"""Gắn dữ liệu game vào template và xuất ra index.html.

Chạy: python3 build.py
"""
import json, pathlib

ROOT = pathlib.Path(__file__).parent
THREE = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"

tpl = (ROOT / "src" / "game.tpl.html").read_text(encoding="utf-8")
data = json.loads((ROOT / "data" / "song-an-game-data.json").read_text(encoding="utf-8"))
html = tpl.replace("__DATA__", json.dumps(data, ensure_ascii=False)).replace("__THREE__", THREE)
(ROOT / "index.html").write_text(html, encoding="utf-8")
print("Đã tạo index.html")
