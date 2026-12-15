"""Validated, per-clinic overrides for the team site's existing content."""
import json
import re
from functools import lru_cache
from pathlib import Path
from urllib.parse import urlsplit

from gallery import Gallery, valid_name

ROOT = Path(__file__).resolve().parent
SITE = ROOT / "site"
CATALOG = json.loads((ROOT / "catalog.json").read_text(encoding="utf-8"))
SERVICE_IDS = {item["id"] for item in CATALOG}
LINKS = {
    "instagram": "https://www.instagram.com/mercymed.kg/",
    "map": "https://2gis.kg/bishkek/firm/70000001080819179",
    "doctor": "https://odoctor.kg/clinics/bishkek/mercymed",
}
DEFAULTS = {"copy": {}, "photos": {}, "links": LINKS, "services": CATALOG,
            "pictures": {}, "destinations": {}}
LANGUAGES = ("en", "ru", "ky")
PAGES = {"index.html", "about.html", "book.html", "contact.html", "doctors.html",
         "mobile-clinics.html", "services.html"}


def images():
    return sorted(p.name for p in (SITE / "assets/img").glob("*")
                  if p.suffix.lower() in (".jpg", ".jpeg", ".png", ".webp"))


@lru_cache(maxsize=1)
def translation_keys():
    keys = {}
    for filename in ("i18n.js", "i18n-ultimate.js"):
        src = (SITE / "assets/js" / filename).read_text(encoding="utf8")
        for key, text in re.findall(r"'([\w.-]+)'\s*:\s*'((?:\\.|[^'\\])*)'", src):
            keys.setdefault(key, set()).update(re.findall(r"\{\w+\}", text))
    for name in ("u.night.sub", "u.night.after", "u.pv.how", "u.pv.sent", "u.f.privacy",
                 "bp.privacy", "cb.note", "cb.done.t", "cb.done.p"):
        keys.setdefault(name, set())
    return keys


def plain(value, limit, label="Text"):
    if not isinstance(value, str):
        raise ValueError(label + " must be text.")
    value = " ".join(value.split())
    if not value or len(value) > limit or re.search(r"[<>\x00]", value):
        raise ValueError(f"{label} must contain 1–{limit} plain text characters.")
    return value


def image_name(value, originals):
    if not isinstance(value, str) or (value not in originals and not valid_name(value)):
        raise ValueError("Choose an image from the clinic gallery.")
    return value


def destination(link):
    message = "Use a clinic page, section, HTTPS link, tel: number or mailto: address."
    if (not isinstance(link, str) or not 1 <= len(link) <= 2048
            or re.search(r"""[\x00-\x1f\x7f<>"'\\]|%(?:0[0-9a-f]|1[0-9a-f]|7f)""", link, re.I)):
        raise ValueError(message)
    if re.fullmatch(r"tel:\+?[0-9() -]+", link, re.I) and 3 <= len(re.findall(r"[0-9]", link)) <= 15:
        return link
    if re.search(r"\s|%(?![0-9a-fA-F]{2})", link) or link.startswith("//"):
        raise ValueError(message)
    url = urlsplit(link)
    if not url.scheme and not url.netloc:
        if (link.startswith(("#", "?")) or url.path == "/site/" or
                url.path.removeprefix("./") in PAGES or
                url.path.removeprefix("/site/") in PAGES):
            return link
    if url.scheme == "https" and url.hostname and url.username is None and not url.netloc.endswith(":"):
        # Reading .port also rejects malformed and out-of-range ports.
        host = url.hostname.encode("idna").decode()
        if url.port != 0 and re.fullmatch(r"[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?"
                                          r"(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*", host, re.I):
            return link
    if re.fullmatch(r"mailto:[a-z0-9_+-]+(?:\.[a-z0-9_+-]+)*@"
                    r"(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,63}", link, re.I):
        return link
    raise ValueError(message)


def placements(section, value):
    picture = section == "pictures"
    localized = "alt" if picture else "labels"
    fields = {"image", "alt"} if picture else {"href", "blank", "labels"}
    originals = set(images()) if picture else set()
    clean = {}
    for slot, row in value.items():
        if (not isinstance(slot, str) or not re.fullmatch(r"[a-zA-Z0-9.:_-]{1,220}", slot)
                or {"__proto__", "prototype", "constructor"}.intersection(re.split(r"[.:]", slot))):
            raise ValueError("Choose a photo or link on the page.")
        if not isinstance(row, dict) or not row or set(row) - fields:
            raise ValueError("Edit a photo or link field.")
        item = {}
        if "image" in row:
            item["image"] = image_name(row["image"], originals)
        if "href" in row:
            item["href"] = destination(row["href"])
        if "blank" in row:
            if not isinstance(row["blank"], bool):
                raise ValueError("Choose whether to open the link in a new tab.")
            item["blank"] = row["blank"]
        if localized in row:
            texts = row[localized]
            if not isinstance(texts, dict) or not texts or set(texts).difference(LANGUAGES):
                raise ValueError("Choose English, Russian or Kyrgyz.")
            item[localized] = {lang: "" if picture and text == "" else plain(text, 300)
                               for lang, text in texts.items()}
        clean[slot] = item
    return clean


def validate_extras(section, value):
    if section == "services":
        if not isinstance(value, list) or not 1 <= len(value) <= 60:
            raise ValueError("Keep between 1 and 60 services.")
        clean, ids, names = [], set(), set()
        originals = set(images())
        for row in value:
            if not isinstance(row, dict) or set(row) - {"image"} != {"id", "group", "name", "description"}:
                raise ValueError("Complete the service card.")
            key = plain(row["id"], 36)
            if key in ids or (key not in SERVICE_IDS and not re.fullmatch(r"extra[a-f0-9]{12}", key)):
                raise ValueError("Invalid or repeated service identifier.")
            if row["group"] not in ("g1", "g2", "g3", "g4"):
                raise ValueError("Pick a service category.")
            name = plain(row["name"], 100, "Service name")
            if name.casefold() in names:
                raise ValueError("This service already exists.")
            ids.add(key)
            names.add(name.casefold())
            clean.append(dict(id=key, group=row["group"], name=name,
                              description=plain(row["description"], 600, "Description")))
            if "image" in row:
                clean[-1]["image"] = image_name(row["image"], originals)
        return clean
    if not isinstance(value, dict):
        raise ValueError("Expected a list of fields.")
    if section in ("pictures", "destinations"):
        return placements(section, value)
    clean = {}
    if section == "copy":
        keys = translation_keys()
        for field, text in value.items():
            language, _, key = field.partition(":")
            if language not in LANGUAGES or (key not in keys and not re.fullmatch(
                    r"(?:svc\.extra[a-f0-9]{12}(?:\.d)?|doc\.(?:person[0-9a-f]{12}|clinic(?:[0-9]|[1-3][0-9]))\.[nr]|cms\.discount|cms\.rating)", key)):
                raise ValueError("Choose a label from the page.")
            text = plain(text, 1200)
            if set(re.findall(r"\{\w+\}", text)) != keys.get(key, set()):
                raise ValueError("Keep the placeholders in braces exactly as shown.")
            clean[field] = text
        if len(json.dumps(clean, ensure_ascii=False).encode()) > 145000:
            raise ValueError("The translation set is too large.")
    if section == "photos":
        originals = set(images())
        for key, target in value.items():
            if key not in originals:
                raise ValueError("Choose an image from the clinic gallery.")
            clean[key] = image_name(target, originals)
    if section == "links":
        if set(value) != set(LINKS):
            raise ValueError("Keep all three contact links.")
        domains = {"map": ("2gis.kg", "2gis.com", "2gis.ru", "maps.google.com", "maps.app.goo.gl"),
                   "doctor": ("odoctor.kg", "www.odoctor.kg"),
                   "instagram": ("instagram.com", "www.instagram.com")}
        for key, link in value.items():
            link = plain(link, 450, "Link")
            url = urlsplit(link)
            if (url.scheme != "https" or url.netloc.lower() not in domains[key] or
                    re.search(r"""[\s'"\\]""", link)):
                raise ValueError("Use a valid HTTPS link for " + key + ".")
            clean[key] = link
    return clean


def check_images(owner, root, section, value):
    if section == "photos":
        names = value.values()
    elif section in ("pictures", "services"):
        rows = value.values() if section == "pictures" else value
        names = (row.get("image") for row in rows)
    elif section == "team":
        names = (person.get("portrait") for person in value)
    else:
        return
    gallery = Gallery(root)
    for name in set(names):
        if valid_name(name):
            gallery.path(owner, name)


def site_script(state, initial):
    """Hook into the existing language renderer, without rewriting any original file."""
    src = (SITE / "assets/js/app.js").read_text(encoding="utf8")
    bridge = "\n".join((ROOT / name).read_text(encoding="utf8")
                       for name in ("placements.js", "bridge.js"))
    data = json.dumps([state, initial], ensure_ascii=True, separators=(",", ":"))
    anchor = "const renderers = [];"
    if src.count(anchor) != 1:
        raise ValueError("Unrecognized clinic renderer.")
    # Mark translated template fields at their source. Equal words can belong to
    # unrelated controls, e.g. a callback choice and a service card title.
    src = re.sub(
        r"""(<(?:span|p|h[1-4]|b|small|label|legend|button|option|a)\b[^<>]*)(>\$\{esc\(t\('([\w.-]+)'\)\)\})""",
        lambda m: m[1] + ' data-edit-key="' + m[3] + '"' + m[2], src)
    src = src.replace('<img src="${IMG}${d.photo}"', '<img data-cms-doctor="${d.id}" src="${IMG}${d.photo}"')
    src = src.replace('<img class="cb-row-face"', '<img data-cms-doctor="${it.doc.id}" class="cb-row-face"')
    src = src.replace('class="svc-tile"', 'class="svc-tile" data-service-id="${s.id}"')
    src = src.replace('class="doc-card"', 'class="doc-card" data-person-id="${d.id}"')
    src = src.replace('class="u-doc"', 'class="u-doc" data-person-id="${d.id}"')
    # Shared templates mount just once. Give them canonical URLs so a second
    # edit after reloading a saved revision still has a known starting point.
    for key in ("ig", "gis", "odoctor"):
        src = src.replace("${LINKS." + key + "}", "${clinic.originalLinks." + key + "}")

    # Regenerate the search data, not the widget or its event listeners.
    # Existing queries and form fields survive a staff preview or undo.
    src = src.replace("const PEDS = DOCTORS.filter", "function callbackCatalog() {\n    const PEDS = DOCTORS.filter")
    src = src.replace("const CB_CHIPS = [", "return CB;\n  }\n  const CB_CHIPS = [")
    src = src.replace("const items = CB.map(", "let CB, items, NOTSURE;\n    const searchIndex = () => CB.map(")
    src = src.replace("const NOTSURE = CB.find(it => it.id === 'notsure');", "")
    marker = "const draw = () => { view.innerHTML = st.step"
    src = src.replace(marker, """const refreshCatalog = () => {
      CB = callbackCatalog();
      items = searchIndex();
      NOTSURE = byId('notsure');
      if (st.pick) {
        st.pick = byId(st.pick.id) || null;
        if (!st.pick) { st.step = 1; st.err = ''; }
      }
    };
    refreshCatalog();
    renderers.push(refreshCatalog);
    """ + marker)
    src = src.replace("const n = DOCTORS.filter(d => d.services.includes(el.dataset.count)).length;",
                      "const countDoctors = () => DOCTORS.filter(d => d.services.includes(el.dataset.count)).length;")
    src = src.replace("el.textContent = tn('dp.count', n);", "el.textContent = tn('dp.count', countDoctors());")
    src = src.replace("lang = next; if (fromUser)", "clinic.reset(); lang = next; if (fromUser)")
    src = src.replace("if (drawer) {", "if (a.target === '_blank') return; if (drawer) {")
    src = src.replace("renderers.forEach(fn => fn());", "renderers.forEach(fn => fn()); clinic.finish(lang);")
    src = src.replace("const day = part('weekday');", "if (clinic.status(status, lang)) return; const day = part('weekday');")
    src = src.replace("update(); setInterval(update, 60000);", "update(); renderers.push(update); setInterval(update, 60000);")
    # Insert trusted code and JSON last, keeping site template changes out of staff text.
    return src.replace(anchor, anchor + "\n" + bridge + "\n" +
                       "const clinic = createClinic(" + data + ");\n", 1)
