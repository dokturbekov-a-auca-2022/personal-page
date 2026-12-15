"""Course markup rules and a full HTTP round trip in two separate browsers."""
from html.parser import HTMLParser
from http.client import HTTPConnection
import json
from pathlib import Path
import re
from tempfile import TemporaryDirectory
from threading import Thread
import unittest
from unittest.mock import patch

import app


class PanelTags(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_body = False
        self.tags = set()
        self.ids = []
        self.css = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "body":
            self.in_body = True
        elif self.in_body:
            self.tags.add(tag)
            if "id" in attrs:
                self.ids.append(attrs["id"])
        if tag == "link" and attrs.get("rel") == "stylesheet":
            self.css.append(attrs["href"])


class CourseTests(unittest.TestCase):
    def test_single_panel_document(self):
        self.assertEqual([p.name for p in app.ROOT.glob("*.html")], ["cms.html"])
        self.assertEqual([p.name for p in app.ROOT.glob("*.css")], ["cms.css"])
        panel = PanelTags()
        html = (app.ROOT / "cms.html").read_text(encoding="utf8")
        panel.feed(html)
        allowed = set("div span h1 h2 h3 p a img ul li button input textarea".split())
        self.assertFalse(panel.tags - allowed)
        self.assertEqual(panel.css, ["/cms.css"])
        self.assertEqual(len(panel.ids), len(set(panel.ids)))
        self.assertIn("Ask AI in Plain English", html)
        self.assertLess(panel.ids.index("prompt"), panel.ids.index("modes"))
        self.assertTrue({"toggle", "approve", "cancel", "stage", "panel"} <= set(panel.ids))
        self.assertNotRegex(html.lower(), r"<style\b|\sstyle\s*=")

    def test_course_css(self):
        css = (app.ROOT / "cms.css").read_text(encoding="utf8")
        css = re.sub(r"/\*.*?\*/", "", css, flags=re.S).lower()
        allowed = set("""align-items align-self background background-color border
            border-bottom border-color border-left border-radius border-right border-style
            border-top box-sizing color display flex flex-direction flex-wrap font font-size
            font-weight gap height justify-content margin margin-bottom margin-left margin-top
            max-height max-width min-height min-width overflow-y padding padding-top width""".split())
        props = set(re.findall(r"[;{]\s*([\w-]+)\s*:", css))
        self.assertFalse(props - allowed)
        self.assertNotRegex(css, r"var\(|\b(?:grid|position|outline)\b|@(?!media)")
        self.assertEqual(set(re.findall(r"display:\s*([\w-]+)", css)), {"flex", "none"})
        self.assertIn("@media", css)

    def test_http_preview_approval_reload_and_isolation(self):
        class QuietHandler(app.Handler):
            def log_message(self, *args):
                pass

        with TemporaryDirectory() as directory, patch.dict("os.environ", CMS_DEMO="1"), \
                patch.multiple(app, PASSWORD=None, OFFLINE=True, DATA=Path(directory)), \
                app.ThreadingHTTPServer(("127.0.0.1", 0), QuietHandler) as server:
            thread = Thread(target=server.serve_forever, args=(0.05,), daemon=True)
            thread.start()

            def call(path, cookie="", payload=None, expected=200):
                client = HTTPConnection(*server.server_address, timeout=4)
                try:
                    headers = {"Content-Type": "application/json", "Cookie": cookie}
                    body = json.dumps(payload) if payload is not None else None
                    client.request("POST" if body else "GET", path, body, headers)
                    reply = client.getresponse()
                    data = reply.read()
                    self.assertEqual(reply.status, expected, path)
                    return data, reply.getheader("Set-Cookie", "").split(";")[0]
                finally:
                    client.close()

            try:
                html, first = call("/cms.html")
                _, second = call("/")
                self.assertEqual(html, (app.ROOT / "cms.html").read_bytes())
                self.assertTrue(first and second and first != second)
                self.assertEqual(json.loads(call("/healthz")[0])["mode"], "offline")
                prompt = dict(revision=0, prompt="Set Saturday 10:00 to 14:00")
                draft = json.loads(call("/api/ask", first, prompt)[0])
                self.assertEqual(json.loads(call("/api/state", first)[0])["revision"], 0)
                call("/api/approve", second, dict(draft, approve=True), 400)
                call("/api/approve", first, dict(draft, approve=True))
                saved = json.loads(call("/api/state", first)[0])
                self.assertEqual(saved["revision"], 1)
                self.assertEqual(saved["data"]["hours"], draft["content"])
                self.assertEqual(json.loads(call("/api/state", second)[0])["revision"], 0)
                call("/api/approve", first, dict(draft, approve=True), 409)
                for path in ("/.env", "/app.py", "/site/../app.py", "/initial.json"):
                    call(path, first, expected=404)
            finally:
                server.shutdown()
                thread.join()
