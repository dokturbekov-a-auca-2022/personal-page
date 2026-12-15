# MercyMed website: ultimate version

Live site: https://mercymed-ultimate.vercel.app

This version keeps the warm family design (cream, Rubik and Onest, round photos of the team). Its look comes from MercyMed's own logo and brand guide (see "The MercyMed look" below). It reworks the site around Dr. Lukas's feedback on all six team sites from the 2 December 2026 class. The site is static HTML, CSS and JavaScript with no build step.

## Run it locally

From this folder:

```shell
python -m http.server 8791 --bind 127.0.0.1
```

Then open http://127.0.0.1:8791/. Stop the server with Ctrl+C.

## How it is built

The pages load the shared files first, then the ultimate layer on top:

- **Styles:** `assets/css/site.css`, then `assets/css/ultimate.css`, then `assets/css/mercymed.css` (the MercyMed look, loaded last).
- **Text:** `assets/js/i18n.js`, then `assets/js/i18n-ultimate.js`, which adds and overrides EN/RU/KY text.
- **Behaviour:** `assets/js/app.js` holds the header, footer, booking, doctors strip and search.

## The MercyMed look

The site should read as one clinic's design, not a collection of features from other team sites. So every visual rule comes from the logo and the brand guide (`02-client/Brand-guide.pdf`, page 5):

- **The bands.** The logo square is nested flat bands: red, orange 4, orange 3, orange 2 and orange 1, plus a yellow sun. They appear as a six-colour ribbon at the top of every page, on the booking and visit cards, on the footer and in the doctors-strip scroll bar. Numbered steps take the band colours in order (booking steps 1–4, the lab steps, "How tests work").
- **The sun.** A yellow disc in an orange-1 ring, at the lower right, as in the logo. It marks one thing per section: the chief doctor in the hero, the 30% lab discount on the photo's corner, the clinic on the map card, and the icon tiles on the Services page.
- **The wordmark.** "MERCY" is grey and "MED" is red, so section headings are ink with one key phrase in brand red.
- **House rules.**
  - Two surfaces: a cream page and white cards. Cards on a white section turn cream, and there are no orange or green slabs. The one black band is the booking section, which carries on the night sky of the clinic's lit sign.
  - One card radius.
  - One primary button: orange, used for booking only. Everything else uses a white outline button, and green appears only on WhatsApp actions.
  - Round frames for people.
  - Stock photos stand in on Home only (the top section, the lab section and the six "What we can help with" columns). The Services page shows the doctors you may see, or a sun tile.

The drawer's WhatsApp message preview uses MercyMed colours and names WhatsApp, rather than copying WhatsApp's own interface.

## What changed, and why

| Feedback | What the site does now |
|---|---|
| Make the logo prominent; say it is a medical centre | Larger logo with no shape behind it, and "Medical centre · International clinic in Bishkek" beside it. The closing banner and the visit card use the logo the same way |
| One way to book, prefilled | Online booking is the main way. Every booking button opens a side drawer, filled in with its doctor or service. The same form is on Home (`#book`) and on `book.html` (`?doctor=`, `?service=`) |
| Booking fields and a WhatsApp preview | Who the visit is for, service, doctor (optional), preferred day and a half-hour time inside opening hours, then name and phone (required) and a note. On Home and `book.html` the form sits on a cream card beside a night photo of the clinic's sign. The drawer also asks for date of birth and can show the message reception would get, in the page's language |
| Ask a question without booking | The visit section and the Contact page offer WhatsApp, Call and a Copy-number button |
| One main label | "Book online" in the header, menu, phone bar and banners; "Book a visit" on doctor and service cards. Secondary actions are "Ask on WhatsApp" and "Call" |
| Languages on phones | Flags for Kyrgyz, Russian and English sit in the header at every width down to 320 px. The phone menu lists them first with full names. Every part of the page switches language, including the preview message and screen-reader labels |
| Short phone pages | The Home page on a phone went from 12,258 px to about 9,950 px tall (English, 390 px): the mobile-clinic band was removed (linked from the "why" list), and descriptions are trimmed on phones. Services use two columns on phones (11,006 → 6,621 px). The doctors strip scrolls sideways with arrows and a "1–2 of 10" position |
| Sticky phone bar | Book online · Call · WhatsApp at the bottom on screens up to 900 px. It stays hidden while the hero's own buttons are on screen |
| What makes MercyMed special, first screen | The hero shows six doctor photos around the chief doctor; tapping one books that doctor. Four linked points follow: local and international doctors, only the tests that help, 30% off lab tests, 10+ years of mobile clinics |
| Doctors you can find | Search understands allergy, ENT, headaches, neurology, cardiology, ultrasound, pregnancy and whole sentences ("my child has a cough", «у ребёнка болит горло», «баламдын тамагы ооруйт») in all three languages. Popular searches are one tap. A note explains that the pediatricians cover these |
| Lab discount | Three numbered steps and a 30% sun on the photo's corner explain the partner-lab discount, passed on to patients, and ask visitors to confirm current terms with reception |
| FAQ, Instagram, O-Doctor, map | Two-column FAQ with lab-discount and parking questions; an Instagram card linking @mercymed.kg; O-Doctor in the header bar, the visit card, the footer and Contact; the 2GIS map card |
| Accurate details | The doctor count matches the cards shown. Plus icons appear only on FAQ rows that open |
| Calm motion | A one-time entrance on the first screen and small hover lifts. Nothing loops |

Two things differ from the brief. The logo is 90 px tall on desktop and 60 px on phones, larger than the brief's 76/52, because the user asked for it to be prominent. The header shows flags only, with the language names in the tooltips and screen-reader labels. Codes would not fit beside the Kyrgyz and Russian navigation at 1181–1440 px.

## Pages

| File | Page |
|---|---|
| index.html | Hero with doctor orbit, four "why MercyMed" points, service columns that open on hover, a side drawer for booking (opens from any "Book a visit" link), the booking form beside the clinic's lit sign, doctors strip, lab discount, FAQ, Instagram, visit card |
| services.html | Search and filters, photo cards for every service, how tests work |
| doctors.html | Search with synonyms and popular searches, filters with counts, all ten team members |
| book.html | The same booking form on its own page |
| mobile-clinics.html, about.html | As in `mercymed-site`, with the new header, footer and phone bar |
| contact.html | Open/closed status, address, hours, call/WhatsApp/copy, Instagram, O-Doctor, map, FAQ |

## Booking is a demo: nothing is sent

The send buttons (the booking section on Home, the booking page, the side drawer and the call-back card on Home) check the form and then say that nothing was sent. Nothing is saved either; only the chosen language is stored in the browser. The code that opens WhatsApp to +996 770 23 18 13 with the request written out, for the visitor to press send, is in place: set `LIVE_BOOKING = true` at the top of `assets/js/app.js`. That also swaps the demo wording (`I18N_DEMO` in `i18n-ultimate.js`) back to the live wording. Do that only once the clinic agrees to receive bookings this way. Sending without that last press would need a server and the WhatsApp Business API.

The WhatsApp, Call and Copy-number buttons elsewhere are ordinary contact links and still work.

## Still needs the clinic

- Which three partner labs give the discount, and the current terms.
- Doctors' tags and the languages each doctor speaks.
- The OneDrive photos of the team, clinic and mobile clinics. Stock stand-ins left on Home (all free under the Unsplash License, unsplash.com/photos/ plus the ID): the top section `EiL21cqvo58`, lab section `ZL-xUYvkaKM`, and the service columns `help-pediatrics` `oGJQt3-X_FY`, `help-family` `eVrm8G3UhYQ`, `help-womens` `c8fnD1rKGCk`, `help-tests` `0jE8ynV4mis`, `help-checkups` `Y2lUjUiay-o`, `help-home` `BUNNEclz-yQ`. None shows MercyMed staff or patients. About and Mobile clinics keep their earlier photos.
- The booking section's photo of the clinic (`assets/img/clinic-night.jpg`) comes from the clinic's 2GIS listing, where a 2GIS user uploaded it. The page credits "Photo: 2GIS". Get the clinic's permission, or its own photo, before this goes on the clinic's own site.
- **Before turning real booking on** (`LIVE_BOOKING`): agreement to receive these bookings, with real patient details, on the clinic's WhatsApp. The footer still says this is a student prototype and not the official website.
- Appointment times: the form offers every half hour from 9:00 to 16:30, skipping lunch. The clinic should confirm these suit its schedule.
- Sign-off on copy, contacts, prices and the Russian and Kyrgyz translations.
