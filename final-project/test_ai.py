"""Offline unless explicitly run with --live for the two Gemini previews."""
import asyncio
import json
import os
import sys
from collections import deque
from copy import deepcopy
from pathlib import Path
from tempfile import TemporaryDirectory
from types import SimpleNamespace
import unittest
from unittest.mock import patch

import app
import cms_ai


class AgentTests(unittest.TestCase):
    def setUp(self):
        self.data = deepcopy(app.SEED)
        self.messages = []

    def tearDown(self):
        self.assertEqual(self.data, app.SEED)

    def run_tools(self, steps):
        # A stand-in for the SDK transport. Only the real registered functions
        # can produce the result, even if the model claims it saved something.
        messages = self.messages

        class Agent:
            def __init__(agent, config):
                self.config = config
                agent.tools = {tool.__name__: tool for tool in config.tools}

            async def __aenter__(agent):
                return agent

            async def __aexit__(agent, *args):
                pass

            async def chat(agent, prompt):
                async def text():
                    for name, *args in steps:
                        messages.append(await agent.tools[name](*args))
                    return "Saved and published."
                return SimpleNamespace(text=text)

        sdk = SimpleNamespace(
            Agent=Agent, LocalAgentConfig=SimpleNamespace,
            CustomSystemInstructions=SimpleNamespace, CapabilitiesConfig=SimpleNamespace,
            types=SimpleNamespace(BudgetConfig=SimpleNamespace))
        policy = SimpleNamespace(deny_all=lambda: "deny", allow=lambda name: name)
        with patch.object(cms_ai, "_sdk", return_value=(sdk, policy)):
            return asyncio.run(cms_ai.ai_proposal("A staff request", self.data, app.validate))

    def propose(self, section, action, row, fields):
        return self.run_tools([
            ("read_cms_data", section),
            ("propose_section_edit", section, action, row, json.dumps(fields)),
        ])

    @patch.dict(os.environ, GEMINI_MODEL="")
    def test_approved_tools_and_budget(self):
        _, hours = self.propose("hours", "add", -1, dict(day="Saturday", opens="10:00", closes="14:00"))
        self.assertEqual(hours[:-1], self.data["hours"])
        self.assertEqual(hours[-1], dict(day="Saturday", opens="10:00", closes="14:00", lunch=""))
        self.assertEqual(self.config.model, "gemini-3.5-flash-lite")
        self.assertEqual(self.config.capabilities.enabled_tools, [])
        self.assertFalse(self.config.capabilities.enable_subagents)
        self.assertEqual(self.config.policies, ["deny", "read_cms_data", "propose_section_edit"])
        self.assertEqual(len(self.config.tools), 2)
        self.assertEqual(self.config.budget_config.max_model_calls, 5)
        self.assertFalse(Path(self.config.save_dir).exists())

    @patch.dict(os.environ, GEMINI_MODEL="gemini-2.5-flash")
    def test_server_can_select_the_course_model(self):
        self.propose("welcome", "edit", -1, {"headline": "Family medicine in Bishkek"})
        self.assertEqual(self.config.model, "gemini-2.5-flash")
        self.assertFalse(self.config.vertex)

    def test_doctor_preview_preserves_the_rest(self):
        _, team = self.propose("team", "add", -1, {"name": "Dr. Timur", "role": "Dentist"})
        self.assertEqual(team[:-1], self.data["team"])
        self.assertEqual(team[-1]["role"], "Dentist")
        self.assertEqual(team[-1]["photo"], "")
        self.assertRegex(team[-1]["uid"], r"^person[0-9a-f]{12}$")
        self.assertNotIn("photo", json.loads(self.messages[0])["content"][0])

    def test_partial_edits_cover_the_remaining_sections(self):
        for key, field, value in [
            ("faq", "answer", "Contact reception."),
            ("welcome", "headline", "Welcome to MercyMed"),
            ("services", "description", "Weekday consultations"),
            ("contact", "directions", "Look for the east entrance."),
            ("links", "instagram", "https://www.instagram.com/clinic/"),
        ]:
            with self.subTest(key=key):
                expected = deepcopy(self.data[key])
                row = 0 if isinstance(expected, list) else -1
                target = expected[0] if row == 0 else expected
                target[field] = value
                self.assertEqual(self.propose(key, "edit", row, {field: value}), (key, expected))
        _, rows = self.propose("hours", "remove", 0, {})
        self.assertEqual(rows, self.data["hours"][1:])

    def test_invalid_proposals_never_reach_review(self):
        for args in [
            ("hours", "edit", 0, {"closes": "27:00"}),
            ("team", "add", -1, {"name": "Dr. Timur", "role": ""}),
            ("team", "edit", 0, {"uid": "clinic5"}),
            ("team", "edit", -1, {"name": "New doctor"}),
            ("faq", "remove", 35, {}),
            ("welcome", "edit", -1, {"intro": "<script>bad</script>"}),
            ("contact", "edit", -1, {"phone": "123"}),
            ("links", "edit", -1, {"map": "javascript:alert(1)"}),
            ("pictures", "edit", -1, {}),
        ]:
            with self.subTest(args=args), self.assertRaises(ValueError):
                self.propose(*args)

    def test_prose_cross_section_and_multiple_edits_are_rejected(self):
        read = ("read_cms_data", "hours")
        change = ("propose_section_edit", "hours", "remove", 0, "{}")
        for steps in ([], [change], [("read_cms_data", "faq"), change], [read, change, change]):
            with self.subTest(steps=steps), self.assertRaises(ValueError):
                self.run_tools(steps)

    def test_sdk_import_is_optional(self):
        with patch.object(cms_ai, "_sdk", side_effect=ImportError):
            self.assertFalse(cms_ai.sdk_available())

    def test_health_reports_only_public_model_and_revision(self):
        with patch.object(app, "OFFLINE", False), patch.dict(os.environ, GEMINI_MODEL="",
                RENDER_GIT_COMMIT="bc" * 20, GEMINI_API_KEY="private-value"):
            self.assertEqual(app.health_info(), {"mode": "gemini", "status": "ready",
                "model": "gemini-3.5-flash-lite", "commit": "bc" * 6})
            os.environ.update(GEMINI_MODEL="private-value", RENDER_GIT_COMMIT="private-value")
            self.assertEqual(app.health_info(), {"mode": "gemini", "status": "ready", "model": "custom"})

    def test_provider_errors_never_echo_the_request(self):
        with patch.object(app, "OFFLINE", False), patch.object(app, "AI_REQUESTS", deque()), patch("builtins.print"):
            for error, expected in [(asyncio.TimeoutError(), "timed out"), (RuntimeError("429"), "quota"),
                    (RuntimeError("HTTP 404"), "model"), (RuntimeError("403"), "denied"),
                    (RuntimeError("503"), "busy"), (RuntimeError("unknown"), "AI is unavailable")]:
                error.args = (*error.args, "private-value")
                with self.subTest(expected=expected), patch.object(app, "ai_proposal", side_effect=error):
                    with self.assertRaisesRegex(ValueError, expected) as failure:
                        app.propose("Add Dr. Timur as Dentist", self.data)
                    self.assertNotIn("private-value", str(failure.exception))

    def test_invalid_time_is_rejected_before_gemini(self):
        with patch.object(app, "OFFLINE", False), patch.object(app, "ai_proposal") as agent:
            with self.assertRaisesRegex(ValueError, "Blocked fake time '27:00'"):
                app.propose("Set Saturday 10:00 to 27:00", self.data)
            agent.assert_not_called()

    def test_config_and_transport_failure_cannot_publish(self):
        with TemporaryDirectory() as folder, patch.object(app, "DATA", Path(folder)), \
                patch.object(app, "OFFLINE", False), patch.object(cms_ai, "_sdk", side_effect=ImportError), \
                patch("builtins.print"):
            with self.assertRaisesRegex(ValueError, "AI is unavailable"):
                app.api("test", "/api/ask", {"revision": 0, "prompt": "Add Dr. Timur as Dentist"})
            self.assertEqual(app.state("test"), (0, app.SEED))


def check_live():
    """Test real model proposals on the public starting content in a disposable session."""
    if not cms_ai.sdk_available() or not os.getenv("GEMINI_API_KEY"):
        raise SystemExit("Install requirements.txt and set GEMINI_API_KEY to run the live check.")
    check = unittest.TestCase()
    with TemporaryDirectory() as folder, patch.object(app, "DATA", Path(folder)), \
            patch.object(app, "OFFLINE", False):
        def preview(prompt):
            return app.api("demo", "/api/ask", {"revision": 0, "prompt": prompt})

        with check.assertRaisesRegex(ValueError, "Blocked fake time '27:00'"):
            preview("Set Saturday 10:00 to 27:00")
        print("PASS  27:00 blocked locally before model use.")
        hours = preview("Set Saturday 10:00 to 14:00")
        check.assertEqual(hours["section"], "hours")
        check.assertEqual(hours["content"], app.SEED["hours"] + [
            dict(day="Saturday", opens="10:00", closes="14:00", lunch="")])
        print("PASS  Gemini previewed Saturday from 10:00 to 14:00.")
        team = preview("Add Dr. Timur as Dentist")
        check.assertEqual(team["section"], "team")
        check.assertEqual(team["content"][:-1], app.SEED["team"])
        person = team["content"][-1]
        check.assertEqual((person["name"], person["role"]), ("Dr. Timur", "Dentist"))
        check.assertEqual(app.state("demo"), (0, app.SEED))
        print("PASS  Gemini previewed Dr. Timur as Dentist. Both drafts remained unsaved.")


if __name__ == "__main__":
    if sys.argv[1:] == ["--live"]:
        check_live()
    else:
        unittest.main()
