"""Exercise multi-section editing using only temporary clinic data."""
from copy import deepcopy
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest

import app
from gallery import Gallery


class BatchTest(unittest.TestCase):
    def setUp(self):
        tmp = TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.addCleanup(setattr, app, "DATA", app.DATA)
        app.DATA = Path(tmp.name)
        self.welcome = dict(app.SEED["welcome"], headline="Care for your family")
        self.links = {"shared:header:link:a2": {"href": "contact.html", "blank": True}}
        self.edits = dict(welcome=self.welcome, destinations=self.links)

    def preview(self, changes, rev=0):
        return app.api("clinic", "/api/preview", dict(revision=rev, changes=changes))

    def save(self, preview, owner="clinic"):
        return app.api(owner, "/api/approve", dict(preview, approve=True))

    def test_normalize_and_commit_a_single_revision(self):
        edits = dict(self.edits, welcome=dict(self.welcome, headline="Care  for your family  "),
                     hours=app.SEED["hours"][::-1])
        preview = self.preview(edits)
        self.assertEqual(set(preview), {"changes", "token", "revision"})
        self.assertEqual(preview["changes"], self.edits)
        self.assertEqual(app.state("clinic"), (0, app.SEED))
        self.assertFalse(list(app.DATA.iterdir()))
        saved = self.save(preview)
        expected = {**app.SEED, **self.edits}
        self.assertEqual(saved, dict(revision=1, data=expected))
        self.assertEqual(app.state("clinic"), (1, expected))
        self.assertEqual(app.state("visitor"), (0, app.SEED))
        reset = self.preview(dict(welcome=app.SEED["welcome"], destinations={}), 1)
        self.save(reset)
        self.assertEqual(app.state("clinic"), (2, app.SEED))

    def test_bad_section_rejects_whole_batch(self):
        with self.assertRaises(app.SectionError) as error:
            self.preview(dict(self.edits, hours=[dict(day="Tuesday", opens="27:00",
                                                       closes="12:00", lunch="")]))
        self.assertEqual(error.exception.section, "hours")
        self.assertIn("27:00", str(error.exception))
        preview = self.preview(self.edits)
        preview["changes"]["destinations"]["shared:header:link:a2"]["href"] = "javascript:void(0)"
        with self.assertRaises(app.SectionError):
            self.save(preview)
        self.assertEqual(app.state("clinic"), (0, app.SEED))

    def test_reject_invalid_or_ambiguous_envelopes(self):
        for invalid in (None, True, [], "text", {}, {"bogus": {}}, {"hours": False},
                        {"team": {}}, {"services": [None]}, {"pictures": {"slot": None}},
                        {"contact": app.SEED["contact"]}):
            with self.subTest(invalid=invalid), self.assertRaises(ValueError):
                self.preview(invalid)
        for extra in ({"section": "welcome"}, {"content": self.welcome}):
            with self.assertRaises(ValueError):
                app.api("clinic", "/api/preview", dict(revision=0, changes=self.edits, **extra))
        with self.assertRaises(app.Conflict):
            self.preview(self.edits, False)
        with self.assertRaises(ValueError):
            app.api("clinic", "/api/ask", dict(revision=0, changes=self.edits, prompt="Close Sunday"))

    def test_token_covers_owner_revision_content_and_batch_shape(self):
        preview = self.preview(self.edits)
        with self.assertRaises(ValueError):
            self.save(preview, "other")
        with self.assertRaises(ValueError):
            app.api("clinic", "/api/approve", preview)
        for bad_token in (None, {}, [], "рус", False):
            with self.assertRaises(ValueError):
                self.save(dict(preview, token=bad_token))
        altered = deepcopy(preview)
        altered["changes"]["welcome"]["headline"] = "Different wording"
        with self.assertRaises(ValueError):
            self.save(altered)
        with self.assertRaises(ValueError):
            self.save(dict(preview, changes=dict(welcome=self.welcome)))
        single = app.api("clinic", "/api/preview", dict(revision=0, section="welcome",
                                                       content=self.welcome))
        with self.assertRaises(ValueError):
            self.save(dict(self.preview(dict(welcome=self.welcome)), token=single["token"]))
        self.save(single)
        with self.assertRaises(app.Conflict):
            self.save(preview)
        self.assertEqual(app.state("clinic"), (1, {**app.SEED, "welcome": self.welcome}))

    def test_upload_checked_again_on_approval(self):
        gallery = Gallery(app.DATA)
        image = (app.SITE / "assets/img/mercymed-logo.png").read_bytes()
        name = gallery.save("visitor", image)
        edits = dict(self.edits, pictures={"header:logo": {"image": name}})
        with self.assertRaisesRegex(app.SectionError, "unavailable"):
            self.preview(edits)
        self.assertEqual(name, gallery.save("clinic", image))
        preview = self.preview(edits)
        gallery.path("clinic", name).unlink()
        with self.assertRaisesRegex(app.SectionError, "unavailable"):
            self.save(preview)
        self.assertEqual(app.state("clinic"), (0, app.SEED))

    def test_section_byte_limit(self):
        links = {"index:link:" + str(i): {"href": "https://example.org/" + "a" * 2000}
                 for i in range(101)}
        with self.assertRaisesRegex(app.SectionError, "too large"):
            self.preview(dict(self.edits, destinations=links))


if __name__ == "__main__":
    unittest.main()
