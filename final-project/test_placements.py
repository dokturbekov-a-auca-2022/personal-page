"""Photo and link overrides through the same preview and approval API as the editor."""
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest

import app
from gallery import Gallery


class PlacementTest(unittest.TestCase):
    def setUp(self):
        tmp = TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.addCleanup(setattr, app, "DATA", app.DATA)
        app.DATA = Path(tmp.name)

    def preview(self, section, content, owner="staff"):
        revision, data = app.state(owner)
        preview = app.api(owner, "/api/preview", dict(
            section=section, content=content, revision=revision))
        self.assertEqual(app.state(owner), (revision, data))
        return preview

    def save(self, section, content):
        preview = self.preview(section, content)
        app.api("staff", "/api/approve", dict(preview, approve=True))
        self.assertEqual(app.state("staff")[1][section], content)

    def test_sparse_edits_and_reset(self):
        pictures = {"index:main.1.img.3": {"image": "stethoscope.jpg"},
                    "header:logo": {"alt": {"ru": "Клиника", "en": ""}}}
        destinations = {"index:main.1.a.3": {"href": "contact.html#faq"},
                        "header:a.2": {"labels": {"ky": "Байланыш"}},
                        "footer:nav_a-15": {"blank": False},
                        "services:Card-12": {"href": "https://example.org", "blank": True,
                                             "labels": {"en": "Clinic", "ru": "Клиника"}}}
        self.save("pictures", pictures)
        self.save("destinations", destinations)
        self.assertEqual(app.state("staff")[1]["pictures"], pictures)
        self.assertEqual(app.state("other"), (0, app.SEED))
        self.save("pictures", {})
        self.save("destinations", {})
        self.assertEqual(app.state("staff"), (4, app.SEED))

    def test_gallery_ownership_and_service_images(self):
        raw = (app.SITE / "assets/img/mercymed-logo.png").read_bytes()
        name = Gallery(app.DATA).save("staff", raw)
        for section, rows in [
            ("pictures", {"header:logo": {"image": name, "alt": {"en": "New logo"}}}),
            ("services", [dict(app.SEED["services"][0], image=name),
                          dict(app.SEED["services"][1], image="stethoscope.jpg"),
                          app.SEED["services"][2]])]:
            with self.subTest(section=section):
                with self.assertRaisesRegex(ValueError, "unavailable"):
                    self.preview(section, rows, "other")
                self.save(section, rows)
        self.save("services", app.SEED["services"])

    def test_only_known_images(self):
        for image in (None, [], "", "missing.png", "../stethoscope.jpg",
                      "https://example.com/face.jpg", "a" * 64 + ".webp"):
            for section, rows in [
                ("pictures", {"header:logo": {"image": image}}),
                ("services", [dict(app.SEED["services"][0], image=image)])]:
                with self.subTest(image=image, section=section), self.assertRaises(ValueError):
                    self.preview(section, rows)

    def test_link_types(self):
        for href in ("#book", "?lang=ru#tests", "contact.html#faq", "./about.html#companies",
                     "/site/book.html?doctor=pak&lang=en", "book.html?service=pediatrics",
                     "https://wa.me/996770231813?text=Hello%20clinic",
                     "https://example.org:8443/visit", "tel:+996770231813",
                     "mailto:reception+help@clinic.kg"):
            with self.subTest(href=href):
                row = {"header:a.2": {"href": href}}
                self.assertEqual(self.preview("destinations", row)["content"], row)

    def test_reject_invalid_links(self):
        for href in (None, {}, "", "javascript:alert(1)", "java\nscript:alert(1)", "data:text/plain,test",
                     "http://example.com", "https:///example.com", "https://staff@example.com",
                     "https://site.com:99999", "https://ex ample.com", "https://-example.org",
                     "//example.org", "///example.org", "/site/../cms.html", "../book.html",
                     "doctors.html\\now", "not-a-page.html", "/cms.html", "#x\" onclick=\"test",
                     "tel:ab12", "mailto:example", "mailto:staff@example.org%0ABcc:bad@example.org",
                     "https://example.org/" + "a" * 2048):
            with self.subTest(href=href), self.assertRaises(ValueError):
                self.preview("destinations", {"header:a.2": {"href": href}})

    def test_reject_bad_keys_and_values(self):
        for slot in ("", "a" * 221, "../image", "icon name", "__proto__", "header:constructor",
                     "constructor.prototype", "index:__proto__.1"):
            with self.subTest(slot=slot), self.assertRaises(ValueError):
                self.preview("pictures", {slot: {"alt": {"en": "Clinic"}}})
        for section, record in [
            ("pictures", {}), ("pictures", {"alt": {"fr": "Unknown"}}),
            ("pictures", {"alt": {"ru": "<b>Bad</b>"}}), ("pictures", {"image": None}),
            ("destinations", {"blank": 1}), ("destinations", {"blank": "true"}),
            ("destinations", {"labels": {}}), ("destinations", {"labels": {"en": ""}}),
            ("destinations", {"labels": {"en": "a" * 301}}),
            ("destinations", {"href": "#book", "onclick": "action()"})]:
            with self.subTest(record=record), self.assertRaises(ValueError):
                self.preview(section, {"header:item": record})

    def test_site_script_hooks(self):
        state = {**app.SEED, "destinations": {"header:a.2": {"labels": {"en": "if (drawer) {"}}}}
        src = app.website.site_script(state, app.SEED)
        self.assertIn((app.ROOT / "placements.js").read_text(encoding="utf8"), src)
        self.assertIn("clinic.reset(); lang = next; if (fromUser)", src)
        self.assertIn("if (a.target === '_blank') return; if (drawer) {", src)
        self.assertIn('data-cms-doctor="${d.id}"', src)
        self.assertIn('data-cms-doctor="${it.doc.id}"', src)
        self.assertIn('"labels":{"en":"if (drawer) {"}', src)
