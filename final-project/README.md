# MercyMed staff editor

Askar Dokturbekov · AUCA COM360 · Individual final project

## Run on Windows, macOS or Linux

Open a terminal inside `final-project` with Python 3.10 or newer.

```sh
python app.py --setup
python app.py --offline --open
```

The first command checks the templates, content and example requests. The second starts the built-in Python server and opens the editor. The usual address is [http://127.0.0.1:8000/cms.html](http://127.0.0.1:8000/cms.html). Leave the terminal open while editing. Press Ctrl+C to stop. Opening the HTML file directly will show unfilled template fields.

## Edit and review

1. Choose a section, then an outlined item. A solid blue border identifies the selected item. The controls appear below the preview on a phone.
2. Edit the fields, use **+ Add**, or choose **Remove**. Manual editing uses zero AI tokens. Photos accept a clinic filename, an HTTPS image address or a JPEG or PNG upload up to 512 KB.
3. Press **Preview changes** to send the form to Python. The page refreshes and shows the saved and proposed versions. Check removals here too.
4. **Approve & Save** commits the reviewed change. **Cancel** discards it. A new preview replaces your old preview. A draft expires after 30 minutes.
5. **View saved site** opens the saved English content in this browser. **Edit site** reopens the panel.

The editor covers opening hours, team cards, services, FAQ and contact details, plus welcome text and links. An omitted weekday is closed. Use 24-hour times and an optional break such as `12:00-13:00`.

## Try the three class examples

Enter each request separately in **Ask AI in Plain English** and choose **Preview request**.

| Request | What to check |
| --- | --- |
| Set Saturday 10:00 to 14:00 | Saturday appears in the preview. Cancel, then check the saved hours. |
| Add Dr. Timur as Dentist | Approve the new card, reload and check the team list. |
| Set Saturday 10:00 to 27:00 | Python blocks 27:00 before contacting the model. |

Offline mode recognizes fixed examples and patterns. For live requests, install `python -m pip install -r requirements.txt`, set `GEMINI_API_KEY` privately in the server environment, and run `python app.py --open`. Check the Gemini badge. The existing project uses `gemini-3.5-flash-lite`. Set `GEMINI_MODEL=gemini-2.5-flash` to use the course example if your account supports it. Keep keys and patient data out of the repository and prompts.

The Antigravity SDK can read selected text with `read_cms_data` and propose one change with `propose_section_edit`. It cannot save. Python validates all changes again at approval.

## Five CMS files and the team site

| File | Responsibility |
| --- | --- |
| `cms.html` | Page and panel templates, fields and review buttons |
| `cms.css` | Flexbox layout, editable borders, hover states and mobile layout |
| `app.py` | Server, native HTML form submission, public content defaults, validation, previews, storage and AI tools |
| `requirements.txt` | Pinned Antigravity SDK for live mode |
| `README.md` | Setup and test instructions |

The separate [team website](site/) is preserved as supplied for the assignment. Python reads only its original image assets and can use the same revision's public images if those are missing. The CMS never serves the team's scripts. Both views block scripts in the browser. Python wraps the controls in ordinary HTML POST forms so all actions work with scripting disabled.

The saved view is a server-rendered English preview of the editable clinic content. The original site's interactive booking, search, translations and map widgets stay in the original team project. Saving changes here affects the CMS database only. It does not publish to the team's public domain.

## Hosting

Render can use root directory `final-project`, build command `python -m pip install -r requirements.txt && python app.py --setup`, start command `python -u app.py` and health path `/healthz`. Set the Gemini key as a private environment variable and `CMS_REQUIRE_AI=1` to require live mode. Render uses `0.0.0.0` and the supplied `PORT`.

Local saves use SQLite in `~/.mercymed-com360`, outside the project. Set `CMS_DATA` to a persistent writable directory on a host for durable saves. Ephemeral disks can reset on restart or redeploy. Public Render demos and `CMS_DEMO=1` separate visitors by browser cookie. For shared staff access use HTTPS and set `CMS_PASSWORD` privately with username `staff`. Use the local default on your own computer only.
