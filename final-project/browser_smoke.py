"""Exercise the real editor using isolated temporary data and no AI calls.

After installing Playwright, run python browser_smoke.py --chrome for local
Google Chrome, or python browser_smoke.py for Playwright's Chromium.
"""
import argparse
from contextlib import contextmanager
from http.server import ThreadingHTTPServer
import os
import re
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Thread
from unittest.mock import patch

from playwright.sync_api import expect, sync_playwright

import app


@contextmanager
def local_demo():
    if not (app.SITE / "index.html").exists():
        raise RuntimeError("Prepare the team site with python app.py --setup first.")
    # Let Windows allocate a free port. Never touch the existing CMS or drafts.
    with TemporaryDirectory() as directory, patch.dict(os.environ, CMS_DEMO="1"), \
            patch.multiple(app, OFFLINE=True, PASSWORD="", DATA=Path(directory)), \
            ThreadingHTTPServer(("127.0.0.1", 0), app.Handler) as server:
        worker = Thread(target=server.serve_forever, daemon=True)
        worker.start()
        try:
            yield f"http://127.0.0.1:{server.server_port}"
        finally:
            server.shutdown()
            worker.join()


def exercise(page, origin):
    errors, requests = [], []
    page.on("pageerror", lambda error: errors.append(error.stack or str(error)))
    page.on("request", lambda req: requests.append(req.url) if req.method == "POST" else None)
    page.route("**/*", lambda r: r.continue_() if r.request.url.startswith(origin + "/") else r.abort())
    page.set_default_timeout(10000)
    panel = page.locator("#panel")
    notice = page.locator("#notice")
    approve = page.locator("#approve")
    preview = page.frame_locator("#clinic")
    hours = preview.locator('[data-i18n="ct.hours.d"]')
    directions = preview.locator('[data-i18n="ct.addr.n"]')
    people = preview.locator(".u-doc")
    questions = preview.locator(".u-faq details")
    hero = preview.locator("#hero-title")
    saturday = "Saturday 10:00–14:00"
    headline = "Care for your family in Bishkek"

    def state():
        # The API request shares this browser's demo cookie.
        response = page.context.request.get(origin + "/api/state")
        assert response.ok, response.status
        return response.json()

    def check_width():
        for element in [page.locator("html"), panel]:
            assert element.evaluate("el => el.scrollWidth <= el.clientWidth + 1"), element

    def ready():
        expect(panel.get_by_role("heading", name="Edit Home", exact=True)).to_be_visible()
        expect(page.locator("#mode")).to_have_text("Offline")
        expect(hero).to_have_text(re.compile(r"\S"))
        check_width()

    def ask(prompt):
        # The composer collapses on selecting a section or previewing a change.
        if page.locator("#prompt").is_hidden():
            page.locator("#showAsk").click()
        page.locator("#prompt").fill(prompt)
        with page.expect_response(origin + "/api/ask"):
            page.locator("#ask").click()

    def save():
        # The prompt response is followed by a separate batch validation.
        expect(approve).to_be_enabled()
        revision = state()["revision"]
        with page.expect_response(origin + "/api/approve") as result:
            approve.click()
        assert result.value.ok, result.value.status
        expect(page.locator("#actions")).to_be_hidden()
        assert state()["revision"] == revision + 1

    def go(label):
        page.locator("#pages").click()
        page.locator("#choosePage").get_by_role("button", name=label, exact=True).click()
        expect(panel.get_by_role("heading", name="Edit " + label, exact=True)).to_be_visible()
        check_width()

    page.goto(origin + "/cms.html")
    ready()
    original = state()
    assert original["offline"] and original["revision"] == 0
    n_people = len(original["data"]["team"])
    n_faq = len(original["data"]["faq"])
    initial_hours = hours.inner_text()
    page.locator("#toggle").click()
    expect(panel).to_be_hidden()
    expect(hero).to_be_visible()
    page.locator("#toggle").click()
    expect(panel).to_be_visible()

    ask("Set Saturday 10:00 to 27:00")
    expect(notice).to_contain_text("Blocked fake time '27:00'")
    expect(approve).to_be_hidden()
    ask("Set Saturday 10:00 to 14:00")
    expect(hours).to_contain_text(saturday)
    expect(approve).to_be_enabled()
    assert state() == original
    page.locator("#cancel").click()
    expect(hours).to_have_text(initial_hours)
    assert state() == original

    ask("Add Dr. Timur as Dentist")
    expect(people).to_have_count(n_people + 1)
    expect(people.last).to_contain_text("Dentist")
    expect(people.last).to_contain_text("Dr. Timur")
    assert state() == original
    save()
    page.reload()
    ready()
    expect(people.last).to_contain_text("Dr. Timur")

    # Direct input must use validation and approval without ever asking the AI.
    start = len(requests)
    hero.click()
    heading = panel.get_by_label("Headline", exact=True)
    heading.fill("")
    expect(notice).to_contain_text("Headline is required")
    expect(approve).to_be_disabled()
    heading.fill(headline)
    expect(hero).to_have_text(headline)
    page.locator("#review").click()
    panel.get_by_role("button", name="Saved version", exact=True).click()
    expect(hero).not_to_have_text(headline)
    expect(approve).to_be_disabled()
    panel.get_by_role("button", name="Your draft", exact=True).click()
    expect(hero).to_have_text(headline)
    save()
    assert origin + "/api/preview" in requests[start:]
    assert origin + "/api/ask" not in requests[start:]

    ask("Set directions to Near Ayu Grand in Tunguch")
    expect(directions).to_contain_text("Tunguch")
    save()
    ask("Add FAQ Is there parking? Yes, parking is free.")
    expect(questions).to_have_count(n_faq + 1)
    expect(questions.last).to_contain_text("Is there parking?")
    save()
    ask("Set Saturday 10:00 to 14:00")
    expect(hours).to_contain_text(saturday)
    save()
    page.reload()
    ready()
    assert state()["revision"] == 5
    expect(hours).to_contain_text(saturday)
    expect(people).to_have_count(n_people + 1)
    expect(questions).to_have_count(n_faq + 1)
    expect(hero).to_have_text(headline)
    expect(directions).to_have_text("Near Ayu Grand in Tunguch")

    # Verify a real file upload, translated alt text and a link in one revision.
    start = len(requests)
    image = preview.locator(".s-hero-photo img")
    rating = preview.locator("a.s-hero-rating")
    panel.get_by_role("button", name="Change homepage hero photo").click()
    with page.expect_response(origin + "/api/photo") as upload:
        panel.locator('input[type="file"]').set_input_files(app.SITE / "assets/img/laboratory.jpg")
    assert upload.value.ok, upload.value.status
    photo = "assets/img/" + upload.value.json()["name"]
    expect(image).to_have_attribute("src", photo)
    panel.get_by_label("Alt text · English").fill("Laboratory reception")
    expect(image).to_have_attribute("alt", "Laboratory reception")
    rating.click()
    panel.get_by_label("Destination", exact=True).fill("contact.html#faq")
    expect(rating).to_have_attribute("href", "contact.html#faq")
    save()
    page.reload()
    ready()
    expect(image).to_have_attribute("src", photo)
    expect(image).to_have_attribute("alt", "Laboratory reception")
    expect(rating).to_have_attribute("href", "contact.html#faq")

    go("Services")
    service = preview.locator('[data-service-id="family"] h3')
    service.click()
    panel.get_by_label("Service name", exact=True).fill("Testing family care")
    expect(service).to_have_text("Testing family care")
    save()
    go("About")
    mission = preview.locator('[data-i18n="ab.mission.t"]')
    mission.click()
    panel.get_by_label("Page text", exact=True).fill("Testing our mission")
    expect(mission).to_have_text("Testing our mission")
    save()
    for label in ("Doctors", "Book a visit", "Mobile clinics", "Contact", "Home", "Services"):
        go(label)
    expect(service).to_have_text("Testing family care")
    go("About")
    expect(mission).to_have_text("Testing our mission")
    for language in ("Russian", "Kyrgyz", "English"):
        page.locator("#languages").get_by_role("button", name=language).click()
        if language == "English":
            expect(mission).to_have_text("Testing our mission")
        else:
            expect(mission).not_to_have_text("Testing our mission")
    assert origin + "/api/ask" not in requests[start:]
    assert not errors, errors


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--chrome", action="store_true", help="Use installed Google Chrome")
    args = parser.parse_args()
    with local_demo() as origin, sync_playwright() as playwright:
        browser = playwright.chromium.launch(**({"channel": "chrome"} if args.chrome else {}))
        try:
            for width, height in [(1366, 768), (390, 844)]:
                with browser.new_context(viewport={"width": width, "height": height},
                                         reduced_motion="reduce", service_workers="block") as context:
                    exercise(context.new_page(), origin)
                print(f"{width}×{height} offline editor checks passed")
        finally:
            browser.close()


if __name__ == "__main__":
    main()
