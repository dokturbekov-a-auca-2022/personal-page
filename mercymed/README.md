# MercyMed website (warm family design)

Static website built from the approved Figma design "v5 — Family (working)" in the file *MercyMed — New Website Design*. Plain HTML, CSS and JavaScript, no build step.

## Run it locally

From the handoff folder:

```shell
python -m http.server 8790 --bind 127.0.0.1 --directory mercymed-site
```

Then open http://127.0.0.1:8790/. Stop the server with Ctrl+C.

## Pages

| File | Page |
|---|---|
| index.html | Home: hero with a quick request card, ages, expanding service panels, four-step booking, doctors, mobile clinics, reviews, closing banner |
| services.html | Search and need filters, a "Not sure where to start?" card, photo cards for 14 services (who you may see, Book this), a jump menu by group, and how tests work |
| doctors.html | Portrait wall, search by name or specialty, filters with counts, large cards for all ten team members (Helps with, Book a visit), and "Not sure who to see?" / "Prefer to talk?" cards |
| book.html | The booking flow on its own page (accepts `?service=` or `?doctor=`) |
| mobile-clinics.html | Mobile clinics story, facts, upcoming trips and support |
| about.html | Mission, vision, values, what MercyMed brings, companies and medical education |
| contact.html | Address, hours, phone and WhatsApp, Instagram, 2GIS, access and FAQ |

## Home page versions (for review)

`variants.html` lists ten alternative Home pages, `home-v01.html` … `home-v10.html`, each with a live preview, what changed and why. Each version keeps the warm family design (cream, orange, round photos, the sun and the dashed ring) but has its own first screen and reworks one or two sections: V1 centred welcome with doctor faces and a big-number strip; V2 orange brand hero with mission, vision and an age timeline; V3 photo hero and a large mobile-clinic photo; V4 the three booking steps in the hero plus a sticky booking bar; V5 service photo tiles that start booking; V6 a wall of doctor portraits that book that doctor; V7 compact; V8 a "why families choose us" checklist and a dark story band; V9 a visit card with a live open/closed status (listed hours, Bishkek time; it does not know public holidays) and a two-column FAQ; V10 greeting bubbles that switch the language and a "Care in your language" band. A ← V n / 10 → pill on each version flips between them; it is a review tool, not part of the design.

The versions are generated from `index.html` by `tools/make_home_versions.py`, so after changing Home, run `python tools/make_home_versions.py` from this folder rather than editing each file. Their extra styles and scripts live in `assets/css/variants.css` and `assets/js/variants.js`, and their text uses the `v.*` keys in `i18n.js`. Once the team picks a version, fold its changes into `index.html` and delete the rest.

## Languages

English, Russian and Kyrgyz. The switcher is in the header, the phone menu and the footer. The choice is remembered in the browser, and `?lang=en|ru|ky` opens a page in a given language. All text lives in `assets/js/i18n.js`. Russian and Kyrgyz are drafts: medical wording needs the clinic's review before launch (Team 4 PRD, R3).

## Booking

The booking flow is a classroom demonstration. Sample details are fixed and read-only, the notes field is switched off, and nothing is sent, saved or booked. Only the chosen site language is stored in the browser.

## Sources for facts

Clinic presentation and questionnaire (02-client), brand guide, and MercyMed's public 2GIS and Instagram pages (02-client/PUBLIC-LISTINGS.md). Address, hours, phone and staff profiles still need the clinic's confirmation. Fonts (Onest, Rubik) load from Google Fonts.
