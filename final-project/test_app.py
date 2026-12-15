"""Run python -m unittest -v. No network, tokens or desktop required."""
from copy import deepcopy
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
import app
class ClinicCase(unittest.TestCase):
    def setUp(self):
        temp = TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        original = app.DATA, app.OFFLINE
        self.addCleanup(self.restore, original)
        app.DATA, app.OFFLINE = Path(temp.name), True
        self.state = lambda: app.api("demo", "/api/state", {})
        self.ask = lambda text: app.api("demo", "/api/ask", dict(prompt=text, revision=0))
        self.save = lambda proposal: app.api("demo", "/api/approve", {**proposal, "approve": True})
    def restore(self, previous):
        app.DATA, app.OFFLINE = previous
    def test_required_commands_and_cancel(self):
        before = self.state()
        hours = self.ask("Set Saturday 10:00 to 14:00")["content"][-1]
        self.assertEqual(hours, dict(day="Saturday", opens="10:00", closes="14:00", lunch=""))
        doctor = self.ask("Add Dr. Timur as Dentist")["content"][-1]
        self.assertEqual(doctor, dict(name="Dr. Timur", role="Dentist", photo=""))
        with self.assertRaisesRegex(ValueError, "Blocked fake time '27:00'"):
            self.ask("Set Saturday 10:00 to 27:00")
        self.assertEqual(before, self.state())
        self.assertFalse(list(app.DATA.iterdir()))
    def test_five_valid_edits_and_isolation(self):
        for key, text in [
            ("hours", "Set Saturday 10:00 to 14:00"),
            ("team", "Add Dr. Timur as Dentist"),
            ("faq", "Add FAQ Is there parking? Yes, parking is free."),
            ("welcome", "Set headline to A family clinic for all ages"),
            ("contact", "Set directions to Near Ayu Grand in Tunguch"),
        ]:
            with self.subTest(key=key):
                before = self.state()
                result = app.api("demo", "/api/ask", dict(prompt=text, revision=before["revision"]))
                self.assertEqual(key, result["section"])
                self.assertEqual(self.state(), before)
                self.save(result)
                after = self.state()
                self.assertEqual(before["revision"] + 1, after["revision"])
                self.assertEqual(after["data"], {**before["data"], key:result["content"]})
                self.assertNotEqual(before["data"][key], after["data"][key])
        self.assertEqual(app.state("visitor2"), (0, app.SEED))
    def test_bad_input_per_section(self):
        d = app.SEED
        bad = [
            ("team", [{**d["team"][0], "name":""}]),
            ("team", [d["team"][0]]*2),
            ("team", [{**d["team"][0], "photo":"../private"}]),
            ("faq", [dict(question="Why?", answer="")]),
            ("welcome", dict(headline="Hi!", intro="<img onerror=bad>")),
            ("contact", {**d["contact"], "phone":"123"}),
            ("hours", [dict(day="Friday",opens="13:00",closes="09:00",lunch="")]),
            ("hours", [dict(day="Sunday",opens="10:00",closes="11:00",lunch="09:00-09:30")]),
            ("hours", [dict(day="Sunday",opens="10:00",closes="14:60",lunch="")]),
            ("hours", d["hours"][:1]*2)
        ]
        for key, value in bad:
            with self.subTest(key=key), self.assertRaises(ValueError):
                app.api("demo", "/api/preview", dict(section=key, content=value, revision=0))
        self.assertEqual(self.state()["data"], d)
    def test_approval_integrity(self):
        proposal = self.ask("Add Dr. Timur as Dentist")
        with self.assertRaises(ValueError):
            app.api("demo", "/api/approve", proposal)
        with self.assertRaises(ValueError):
            app.api("other", "/api/approve", dict(proposal, approve=True))
        edited = deepcopy(proposal)
        edited["content"][-1]["role"] = "Changed after review"
        with self.assertRaises(ValueError):
            self.save(edited)
        self.assertEqual(self.state()["revision"], 0)
        self.save(proposal)
        with self.assertRaises(app.Conflict):
            self.save(proposal)
    def test_direct_edit_and_remove(self):
        for section in ("hours", "team", "faq"):
            with self.subTest(section=section):
                rows = deepcopy(app.SEED[section])
                rows.pop()
                result = app.api("demo", "/api/preview", dict(section=section, content=rows, revision=0))
                self.assertEqual(rows, result["content"])
                self.assertEqual(app.SEED, self.state()["data"])
if __name__ == "__main__":
    unittest.main()
