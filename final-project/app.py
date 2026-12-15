"""COM360 • MercyMed. Local mode needs only Python 3.10+ after site setup."""
import argparse
import content as website
from cms_ai import ai_proposal, sdk_available, model_name
from gallery import Gallery, MAX_BYTES, valid_name
import asyncio
import base64
import hashlib
import hmac
import io
import json
import mimetypes
import os
import re
import secrets
import shutil
import tempfile
import threading
import time
from collections import deque
import urllib.request
import zipfile
from copy import deepcopy
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit
ROOT = Path(__file__).resolve().parent
SITE = ROOT / "site"
SOURCE = "dokturbekov-a-auca-2022/mercymed-ultimate"
PIN = "fdba7a000a958e4892c5cc6dad88af996d397ef3"
SEED = json.loads((ROOT / "initial.json").read_text(encoding="utf-8"))
SEED.update(website.DEFAULTS)
DAYS = "Monday Tuesday Wednesday Thursday Friday Saturday Sunday".split()
PHOTOS = {x["photo"] for x in SEED["team"]}
LIMITS = dict(day=9, opens=5, closes=5, lunch=11, name=75, role=110, photo=64,
              question=180, answer=600, phone=26, address=180, directions=140,
              headline=95, intro=260)
KEY = secrets.token_bytes(32)
DATA = Path(os.getenv("CMS_DATA", str(ROOT / "drafts")))
LOCK = threading.RLock()
PASSWORD = os.getenv("CMS_PASSWORD")
OFFLINE = True
AI_LOCK = threading.BoundedSemaphore(2)
AI_REQUESTS = deque()
# Keep a whole collection small enough for subsequent edits and resets.
SECTION_BYTES = 200_000
REQUEST_BYTES = len(SEED) * SECTION_BYTES + 4096
def prepare_site():
    """Use the team's existing copy unchanged, or unpack the pinned public revision once."""
    if (SITE / "index.html").is_file() and (SITE / "assets/js/app.js").is_file():
        return
    if SITE.exists():
        raise RuntimeError("Incomplete site folder. Keep a backup and move it before setup.")
    url = f"https://codeload.github.com/{SOURCE}/zip/{PIN}"
    with tempfile.TemporaryDirectory(dir=ROOT) as temp:
        folder = Path(temp)
        with urllib.request.urlopen(url, timeout=60) as response:
            archive = io.BytesIO(response.read(50_000_000))
        with zipfile.ZipFile(archive) as z:
            for entry in z.infolist():
                if entry.is_dir():
                    continue
                parts = entry.filename.split("/")[1:]
                if not parts or ".." in parts or any("\\" in p or ":" in p for p in parts):
                    raise ValueError("Unexpected site archive path.")
                target = folder.joinpath(*parts).resolve()
                if folder not in target.parents:
                    raise ValueError("Unexpected site archive path.")
                target.parent.mkdir(parents=True, exist_ok=True)
                with z.open(entry) as src, target.open("wb") as dst:
                    shutil.copyfileobj(src, dst)
        if not (folder / "index.html").is_file() or not (folder / "assets/js/app.js").is_file():
            raise ValueError("The clinic snapshot is incomplete.")
        # Rename a child so TemporaryDirectory can clean up its original directory.
        staged = folder / "_ready"
        staged.mkdir()
        for item in folder.iterdir():
            if item != staged:
                item.rename(staged / item.name)
        staged.rename(SITE)
def emit(value):
    return json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(",", ":"))
def reject(condition, reason):
    if condition:
        raise ValueError(reason)
def clock(value):
    reject(not re.fullmatch(r"(?:[01]\d|2[0-3]):[0-5]\d", value, re.ASCII),
           f"Blocked fake time '{value}'. Use 00:00 through 23:59.")
    return value
def validate(section, content):
    """Apply exactly the same constraints to AI, form and approval requests."""
    reject(not isinstance(section, str) or section not in SEED, "Choose a clinic section.")
    if section in website.DEFAULTS:
        return website.validate_extras(section, content)
    template = SEED[section]
    multiple = isinstance(template, list)
    if multiple:
        reject(not isinstance(content, list) or len(content) > (7 if section == "hours" else 40),
               "Check the number of rows.")
        reject(not content and section != "hours", "Keep at least one entry.")
        template = template[0]
    rows = deepcopy(content) if multiple else [deepcopy(content)]
    seen = set()
    team_ids = set()
    for row in rows:
        portrait = row.pop("portrait", None) if section == "team" and isinstance(row, dict) else None
        uid = None
        if section == "team" and isinstance(row, dict) and "uid" in row:
            # Legacy cards predate persistent IDs. New people keep their IDs
            # when a preceding row moves or is removed.
            uid = row.pop("uid")
            reject(not isinstance(uid, str) or not re.fullmatch(
                r"person[0-9a-f]{12}|clinic(?:[0-9]|[1-3][0-9])", uid) or uid in team_ids,
                "Invalid or duplicate team member identifier.")
            team_ids.add(uid)
        reject(not isinstance(row, dict) or set(row) != set(template), "Check the field names.")
        for field, val in row.items():
            label = field.capitalize()
            reject(not isinstance(val, str), label + " must be text.")
            val = row[field] = " ".join(val.split())
            reject(not val and field not in ("photo", "lunch", "directions"), label + " is required.")
            reject(len(val) > LIMITS[field] or any(c in val for c in "<>\x00"),
                   f"{label} must be plain text up to {LIMITS[field]} characters.")
        if section == "hours":
            reject(row["day"] not in DAYS, "Use a full weekday, such as Monday.")
            start, end = clock(row["opens"]), clock(row["closes"])
            reject(end <= start, "Closing time must be after opening time.")
            if row["lunch"]:
                pair = row["lunch"].split("-")
                reject(len(pair) != 2, "Use 12:00-13:00 for a break, or leave it blank.")
                reject(not start < clock(pair[0]) < clock(pair[1]) < end,
                       "The break must be inside the opening hours.")
        elif section == "team":
            if uid is not None:
                row["uid"] = uid
            if portrait is not None:
                reject(not isinstance(portrait, str) or not valid_name(portrait), "Select a valid portrait.")
                row["portrait"] = portrait
            reject(row["photo"] not in PHOTOS, "Select a clinic portrait.")
            reject(any(not any(ch.isalpha() for ch in row[f]) for f in ("name", "role")),
                   "Include a name and a role in words.")
        elif section == "contact":
            reject(not re.fullmatch(r"\+996(?:[ -]?[0-9]){9}", row["phone"]),
                   "Use +996 followed by nine digits.")
            reject(len(row["address"]) < 5, "Write a complete street address.")
        elif section == "faq":
            reject(len(row["question"]) < 4 or len(row["answer"]) < 2, "Complete the question and answer.")
        elif section == "welcome":
            reject(len(row["headline"]) < 4 or len(row["intro"]) < 8, "Write a headline and a short introduction.")
        if multiple:
            key = row[{"hours": "day", "team": "name", "faq": "question"}[section]].casefold()
            reject(key in seen, "This entry is already on the page.")
            seen.add(key)
    if section == "hours":
        rows.sort(key=lambda row: DAYS.index(row["day"]))
    return rows if multiple else rows[0]
def offline_proposal(prompt, data):
    """Deterministic classroom exercises. No network or token use."""
    def match(pattern):
        return re.fullmatch(pattern, prompt, re.I)
    if m := match(r"add service (.+?) [|] (.+)"):
        return "services", data["services"] + [dict(id="extra" + secrets.token_hex(6), group="g1",
                                                     name=m[1], description=m[2])]
    if m := match(r"rename service (.+?) to (.+)"):
        items = deepcopy(data["services"])
        for item in items:
            if item["name"].casefold() == m[1].casefold():
                item["name"] = m[2]
                return "services", items
        raise ValueError("Use the name shown on the Services page.")
    if m := match(r"(?:set|change|open)\s+(\w+)\s+(?:(?:from|to)\s+)?(\d+:\d+)\s*(?:to|[-–])\s*(\d+:\d+)\.?"):
        day, start, end = m.groups()
        day = day.title()
        start, end = clock(start.zfill(5)), clock(end.zfill(5))
        rows = [r for r in data["hours"] if r["day"] != day]
        lunch = next((r["lunch"] for r in data["hours"] if r["day"] == day), "")
        rows.append(dict(day=day, opens=start, closes=end, lunch=lunch))
        return "hours", rows
    if (m := match(r"(?:close|remove)\s+(\w+)\.?")) and m[1].title() in DAYS:
        day = m[1].title()
        reject(day not in DAYS, "Choose a weekday.")
        return "hours", [r for r in data["hours"] if r["day"] != day]
    if m := match(r"add\s+faq\s+(.+?\?)\s*(?:\||:|[-–])?\s*(.+)"):
        return "faq", data["faq"] + [dict(question=m[1], answer=m[2])]
    if m := match(r"add (?:a )?(?:new )?([\w -]+) (?:named|called) (.+?)\.?"):
        return "team", data["team"] + [dict(name=m[2], role=m[1].capitalize(), photo="")]
    if m := match(r"add\s+(.+?)\s+as\s+(.+?)\.?"):
        return "team", data["team"] + [dict(name=m[1], role=m[2], photo="")]
    if m := match(r"remove\s+(.+)"):
        return "team", [r for r in data["team"] if r["name"].casefold() != m[1].casefold()]
    if m := match(r"(?:set|change)\s+(?:the\s+)?(address|phone|directions|headline|intro)\s+(?:to\s+)?(.+)"):
        field = m[1].lower()
        section = "contact" if field in data["contact"] else "welcome"
        return section, {**data[section], field: m[2]}
    raise ValueError("Offline mode understands the examples in the panel. Choose one or use the fields below.")
def public_ai_error(exc):
    """Return only fixed messages. SDK exceptions can include private request data."""
    details = str(exc).lower()
    if isinstance(exc, asyncio.TimeoutError) or "deadline_exceeded" in details:
        return "Gemini timed out. Try a shorter request or edit the fields directly."
    if "429" in details or "resource_exhausted" in details or "quota exceeded" in details:
        return "Gemini reached its request or quota limit. Try later or edit directly."
    if "404" in details or "model not found" in details:
        return "The configured Gemini model is unavailable. Use the fields until the model is updated."
    if "403" in details or "401" in details or "api_key_invalid" in details:
        return "Gemini denied access. Ask the site owner to check the server credentials."
    if "503" in details or "overloaded" in details:
        return "Gemini is temporarily busy. Try again in a minute or edit directly."
    return "AI is unavailable. Try again later or edit directly."


def health_info():
    result = {"status": "ready", "mode": "offline" if OFFLINE else "gemini"}
    commit = os.getenv("RENDER_GIT_COMMIT", "")
    if re.fullmatch(r"[0-9a-f]{40}", commit):
        result["commit"] = commit[:12]
    if not OFFLINE:
        model = model_name()
        result["model"] = model if model in {"gemini-3.5-flash-lite", "gemini-2.5-flash"} else "custom"
    return result


def propose(prompt, data):
    reject(not isinstance(prompt, str) or not 1 <= len(prompt.strip()) <= 500,
           "Enter a request of up to 500 characters.")
    prompt = prompt.strip()
    for value in re.findall(r"(?<!\d)\d{1,3}:\d{2}(?!\d)", prompt):
        clock(value.zfill(5))
    if OFFLINE:
        return offline_proposal(prompt, data)
    reject(not AI_LOCK.acquire(blocking=False), "The assistant is busy. Try again shortly.")
    try:
        if os.getenv("RENDER") and not PASSWORD:
            # Limit public requests before they consume any provider quota.
            with LOCK:
                now = time.monotonic()
                while AI_REQUESTS and AI_REQUESTS[0] <= now - 60:
                    AI_REQUESTS.popleft()
                reject(len(AI_REQUESTS) >= 6, "AI is busy. Use the fields or try again in a minute.")
                AI_REQUESTS.append(now)
        return asyncio.run(asyncio.wait_for(ai_proposal(prompt, data, validate), timeout=50))
    except ValueError:
        raise
    except Exception as exc:
        print("AI request failed:", type(exc).__name__, flush=True)
        raise ValueError(public_ai_error(exc)) from None
    finally:
        AI_LOCK.release()
def saved_path(owner):
    return DATA / (hashlib.sha256(owner.encode()).hexdigest() + ".json")
def state(owner):
    with LOCK:
        path = saved_path(owner)
        if not path.exists():
            return 0, deepcopy(SEED)
        document = json.loads(path.read_text(encoding="utf8"))
        return document["revision"], {**deepcopy(SEED), **document["data"]}
def sign(owner, revision, section, content):
    payload = emit([owner, revision, section, content]).encode()
    return hmac.new(KEY, payload, hashlib.sha256).hexdigest()
class Conflict(Exception):
    pass

class SectionError(ValueError):
    def __init__(self, section, reason):
        self.section = section
        label = {"copy": "Page text", "destinations": "Links", "pictures": "Photos",
                 "links": "Shared links", "photos": "Shared photos"}.get(section, section.title())
        super().__init__(f"{label} — {reason}")

def clean_section(owner, section, value):
    clean = validate(section, value)
    reject(len(emit(clean).encode()) > SECTION_BYTES, "This section is too large.")
    website.check_images(owner, DATA, section, clean)
    return clean

def batch_changes(owner, data, changes):
    """Validate every submitted section before dropping normalized no-ops."""
    reject(not isinstance(changes, dict) or not changes or set(changes).difference(SEED),
           "Select one or more clinic sections.")
    changed = {}
    for section, value in changes.items():
        try:
            clean = clean_section(owner, section, value)
        except ValueError as exc:
            raise SectionError(section, str(exc)) from exc
        if clean != data[section]:
            changed[section] = clean
    reject(not changed, "This matches the saved page. Make a change first.")
    return changed

def api(owner, path, body):
    rev, data = state(owner)
    if path == "/api/state":
        return dict(revision=rev, data=data, initial=SEED, offline=OFFLINE, images=website.images(),
                    uploads=Gallery(DATA).images(owner))
    reject(not isinstance(body, dict), "Expected a JSON object.")
    if type(body.get("revision")) is not int or body["revision"] != rev:
        raise Conflict()
    if "changes" in body:
        reject(path not in ("/api/preview", "/api/approve") or "section" in body or "content" in body,
               "Send a single section or a set of changes.")
        updates = batch_changes(owner, data, body["changes"])
        # None cannot be a valid section. A batch signature is distinct even
        # when a single section survived normalization.
        token = sign(owner, rev, None, updates)
        preview = dict(revision=rev, changes=updates, token=token)
    else:
        if path == "/api/ask":
            section, raw = propose(body.get("prompt"), data)
        else:
            section, raw = body.get("section"), body.get("content")
        clean = clean_section(owner, section, raw)
        reject(clean == data[section], "This matches the saved page. Make a change first.")
        updates = {section: clean}
        token = sign(owner, rev, section, clean)
        preview = dict(revision=rev, section=section, content=clean, token=token)
    if path in ("/api/preview", "/api/ask"):
        return preview
    supplied = body.get("token")
    reject(path != "/api/approve" or body.get("approve") is not True or
           not isinstance(supplied, str) or not supplied.isascii() or not hmac.compare_digest(token, supplied),
           "Preview this revision again before approving.")
    data.update(updates)
    with LOCK:
        if state(owner)[0] != rev:
            raise Conflict()
        DATA.mkdir(parents=True, exist_ok=True)
        target = saved_path(owner)
        temp = target.with_suffix(".tmp")
        temp.write_text(emit(dict(data=data, revision=rev + 1)), encoding="utf8")
        temp.replace(target)
    return dict(revision=rev + 1, data=data)
class Handler(BaseHTTPRequestHandler):
    def reply(self, status, content, mime="application/json; charset=utf-8"):
        if isinstance(content, dict):
            content = emit(content)
        if isinstance(content, str):
            content = content.encode()
        self.send_response(status)
        self.send_header("Content-Type", mime)
        self.send_header("Content-Length", str(len(content)))
        self.send_header("Cache-Control", "no-store" if mime.startswith(("application/json", "text/html")) else "private, no-cache")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("X-Frame-Options", "SAMEORIGIN")
        if status == 401:
            self.send_header("WWW-Authenticate", 'Basic realm="MercyMed staff"')
        if getattr(self, "cookie", None):
            self.send_header("Set-Cookie", self.cookie)
        self.end_headers()
        self.wfile.write(content)
    def authorize(self):
        self.cookie = None
        self.owner = "staff"
        if PASSWORD:
            expected = b"Basic " + base64.b64encode(("staff:" + PASSWORD).encode())
            if not hmac.compare_digest(self.headers.get("Authorization", "").encode(), expected):
                self.reply(401, {"error": "Staff sign-in required."})
                return False
        elif os.getenv("RENDER") or os.getenv("CMS_DEMO"):
            # Public class demo. Each browser has an independent copy of the clinic.
            match = re.search(r"(?:^|; *)clinic=([0-9a-f]{48})(?:;|$)", self.headers.get("Cookie", ""))
            self.owner = match[1] if match else secrets.token_hex(24)
            if not match:
                self.cookie = f"clinic={self.owner}; HttpOnly; SameSite=Strict; Path=/; Max-Age=2592000"
        return True
    def do_GET(self):
        if self.path == "/healthz":
            return self.reply(200, health_info())
        if not self.authorize():
            return
        path = unquote(urlsplit(self.path).path)
        if path == "/api/state":
            return self.reply(200, api(self.owner, path, {}))
        if path in ("/", "/cms.html"):
            return self.reply(200, (ROOT / "cms.html").read_bytes(), "text/html; charset=utf-8")
        if path == "/site/assets/js/app.js":
            source = website.site_script(state(self.owner)[1], SEED)
            return self.reply(200, source, "text/javascript; charset=utf-8")
        if path.startswith("/site/assets/img/") and valid_name(path.split("/")[-1]):
            try:
                photo = Gallery(DATA).path(self.owner, path.split("/")[-1])
                return self.reply(200, photo.read_bytes(), mimetypes.guess_type(photo.name)[0])
            except (ValueError, OSError):
                return self.reply(404, {"error": "Unknown image."})
        if path in ("/cms.css", "/editor.js", "/studio.js", "/media.js", "/links.js"):
            file = ROOT / path[1:]
        elif path.startswith("/site/"):
            file = (SITE / (path[6:] or "index.html")).resolve()
            if SITE.resolve() not in file.parents or any(p.startswith(".") for p in file.relative_to(SITE.resolve()).parts):
                return self.reply(404, {"error": "File unavailable."})
        else:
            return self.reply(404, {"error": "Unknown page."})
        if not file.is_file():
            return self.reply(404, {"error": "File unavailable."})
        mime = mimetypes.guess_type(file.name)[0] or "application/octet-stream"
        if file.suffix == ".js":
            mime = "text/javascript"
        self.reply(200, file.read_bytes(), mime)
    def do_POST(self):
        if not self.authorize():
            return
        if self.path == "/api/photo":
            if (self.headers.get("Sec-Fetch-Site") == "cross-site" or
                    self.headers.get("X-Clinic-Upload") != "photo"):
                return self.reply(403, {"error": "Use the photo picker."})
            try:
                size = int(self.headers.get("Content-Length", "0"))
                reject(not 1 <= size <= MAX_BYTES, "Choose an image under 4 MiB.")
                name = Gallery(DATA).save(self.owner, self.rfile.read(size))
                return self.reply(200, {"name": name})
            except ValueError as exc:
                return self.reply(400, {"error": str(exc)})
            except OSError:
                return self.reply(500, {"error": "Photo could not be stored."})
        if self.path not in ("/api/ask", "/api/preview", "/api/approve"):
            return self.reply(404, {"error": "Unknown action."})
        if self.headers.get("Sec-Fetch-Site") == "cross-site" or self.headers.get_content_type() != "application/json":
            return self.reply(403, {"error": "Use the staff editor."})
        try:
            size = int(self.headers.get("Content-Length", "0"))
            reject(not 1 <= size <= REQUEST_BYTES, "Invalid request size.")
            body = json.loads(self.rfile.read(size))
            reject(not isinstance(body, dict), "Expected a JSON object.")
            self.reply(200, api(self.owner, self.path, body))
        except Conflict:
            self.reply(409, {"error": "Another tab saved a newer version. Reload to review it."})
        except SectionError as exc:
            self.reply(400, {"error": str(exc), "section": exc.section})
        except (ValueError, RecursionError) as exc:
            self.reply(400, {"error": str(exc)})
        except OSError:
            self.reply(500, {"error": "Unable to save. Check storage and try again."})
if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--offline", action="store_true", help="No Gemini calls")
    parser.add_argument("--open", action="store_true", help="Launch a local browser on an available port")
    parser.add_argument("--setup", action="store_true", help="Prepare the site and exit")
    args = parser.parse_args()
    prepare_site()
    if not args.setup:
        OFFLINE = args.offline or not os.getenv("GEMINI_API_KEY") or not sdk_available()
        if not args.offline and OFFLINE and os.getenv("GEMINI_API_KEY"):
            print("Live AI needs the Antigravity SDK. Install requirements.txt. Using offline commands.")
        if OFFLINE and os.getenv("CMS_REQUIRE_AI") == "1":
            raise SystemExit("Live mode needs the SDK and a server-side GEMINI_API_KEY.")
        port = int(os.environ.get("PORT", 8000))
        if args.open or os.getenv("CMS_LOCAL") == "1":
            import webbrowser
            try:
                server = ThreadingHTTPServer(("127.0.0.1", port), Handler)
            except OSError:
                if not args.open:
                    raise
                server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
        else:
            server = ThreadingHTTPServer(("0.0.0.0", port), Handler)
        url = f"http://127.0.0.1:{server.server_port}/cms.html"
        print("MercyMed at", url, "Offline" if OFFLINE else "Gemini", flush=True)
        if args.open:
            webbrowser.open(url)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            print("Editor stopped.")
        finally:
            server.server_close()
