"""使用 Python 3.9+ 从 public/ 导出可直接在浏览器中打开的单文件。"""
import argparse
import base64
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"


def read(name):
    return (PUBLIC / name).read_text(encoding="utf-8")


def as_url(name, mime):
    data = base64.b64encode((PUBLIC / name).read_bytes()).decode("ascii")
    return "data:" + mime + ";base64," + data


def export():
    html = read("index.html")
    html = re.sub(r'<link rel="preload" [^>]+>\s*', "", html)
    for name, mime in [
        ("favicon.svg", "image/svg+xml"),
        ("favicon.png", "image/png"),
        ("apple-touch-icon.png", "image/png"),
    ]:
        html = html.replace('href="' + name + '"', 'href="' + as_url(name, mime) + '"')
    html = html.replace('<link rel="stylesheet" href="assets/atlas.css">',
                        "<style>\n" + read("assets/atlas.css") + "\n</style>")
    html = html.replace('<span id="editionName">网络版</span>', '<span id="editionName">离线版</span>')
    data = read("assets/atlas-data.js")
    config, code = read("assets/atlas.js").split("\n", 1)
    settings = json.loads(config.split("=", 1)[1])
    settings["offline"] = True
    for key in ("terrain", "detail"):
        settings[key] = as_url(settings[key], "image/webp")
    settings["quotes"] = json.loads(read(settings["quotes"]))
    graph_script = read(settings["graph"])
    settings["graph"] = None
    data = data + "\n" + graph_script + "\n"
    config = json.dumps(settings, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
    for name, script in [("atlas-data", data), ("atlas", "const edition=" + config + "\n" + code)]:
        if re.search("</script", script, re.I):
            raise ValueError("请转义脚本内的 HTML 结束标签")
        html, count = re.subn(r'<script src="assets/' + name + r'\.js"[^>]*></script>',
                              lambda _: "<script>\n" + script + "\n</script>", html)
        if count != 1:
            raise ValueError("未找到资源 " + name)
    if re.search(r'(?:src|href)="(?:assets/|\.\./)', html):
        raise ValueError("仍有未内嵌的本地资源")
    return html


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("file", nargs="?", type=Path, default=ROOT / "应许之地-离线版-v1.0.2.html")
    out = parser.parse_args().file.resolve()
    if out.suffix.lower() != ".html" or PUBLIC in out.parents:
        parser.error("请在 public 目录之外指定 .html 输出路径。")
    out.write_bytes(export().encode("utf-8"))
    print(out)

