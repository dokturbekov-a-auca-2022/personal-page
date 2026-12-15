# MercyMed staff editor

Askar Dokturbekov · AUCA COM360 · Individual final project

[Watch or download the one-minute walkthrough](https://raw.githubusercontent.com/dokturbekov-a-auca-2022/personal-page/main/final-project/demo/MercyMed-CMS.mp4) · [Captions](demo/MercyMed-CMS.srt) · [Deploy on Render](https://render.com/deploy?repo=https://github.com/dokturbekov-a-auca-2022/personal-page)

The walkthrough uses Chrome screenshots and Microsoft David computer narration. Its example prompts run offline. Live Gemini requires the separate setup below.

## Try the editor

On Windows, extract the entire archive and double-click **Start-MercyMed.cmd** in **final-project**. Leave the terminal open. The launcher tries port 8792, then an available local port. Alternatively, run these commands in this folder with Python 3.10 or newer.

```sh
python app.py --offline --open
```

1. Choose a page in the top bar. **Edit Site** reveals the controls and **Preview** hides them so you can browse normally.
2. Click a blue dashed area. Hover shows **Edit**. A solid border marks the selection. The controls move below the preview on a small screen.
3. Change the wording, upload a photo or pick a link destination. Changes appear in the preview. Direct editing never calls an AI service.
4. Use **Review** to compare the saved and proposed versions. **Approve & Save** applies the validated changes together. **Cancel** discards the current draft. Undo and redo are available during the editing session.
5. Reload to see saved changes. Open `/site/index.html` in the same browser to view the saved site on its own. If another tab saved a newer version, reload before approving again.

## What can staff change?

| Area | How to try it |
| --- | --- |
| Opening hours | Add or remove a day, set start and end times or edit a lunch break. A missing day is closed. |
| Team cards | Add, edit or remove a doctor. Use a portrait or initials. |
| Service catalog | Change names, descriptions and groups. New entries direct visitors to reception. |
| Frequently asked questions | Add, correct or remove a question and its answer. |
| Contact details | Change the phone number, address or directions. |
| Homepage introduction | Change the main heading and introduction. |
| Text and buttons | Search the seven pages with Ctrl+K or click the text. Keep any placeholders in braces. |
| Photos | Replace a particular image and edit its alternative text. |
| Shared photos and logo | Replace a source image wherever it appears. |
| Links and buttons | Change the label or destination of a link. |
| Shared external links | Update Instagram, directions and O-Doctor. |

Choose **EN**, **RU** or **KY** to change localized wording. Shared wording can occur on several pages. Structured additions use English until translated. Hours, phone numbers and shared images apply across languages. Changing a card does not create an appointment schedule or change the map pin. The editor keeps the team's page layouts and booking logic.

Uploads accept JPEG, PNG and static WebP up to 4 MiB. Canceling leaves the saved page untouched. An uploaded file may remain in the gallery for later use. Use public demonstration content only. Do not enter medical records or private contact information.

## Plain-English requests

Open **Ask AI in Plain English** at the top of the panel. A selected field collapses the prompt so there is room to edit. Click the prompt heading to expand it again. The **Offline** badge means a small parser handles specific examples.

| Try this | Expected result |
| --- | --- |
| Set Saturday 10:00 to 14:00 | Saturday appears in the preview. |
| Set Saturday 10:00 to 27:00 | The time is rejected before a model call. |
| Add Dr. Timur as Dentist | A new preview card appears. Cancel to discard it. |
| Set headline to Family care in Bishkek | The homepage heading updates. |
| Add FAQ Is there parking? Yes, parking is free. | A question appears for review. |
| Set directions to Near Ayu Grand in Tunguch | The contact directions update. |
| Rename service Family medicine to Family consultations | The service keeps its original ID. |

For live requests use Python 3.12, an internet connection and a dedicated Gemini API key. These Windows commands install the pinned Google Antigravity SDK, request the key without displaying it, test two real proposals in disposable storage and launch the editor if both pass. On Linux or macOS use `.venv/bin/python` in place of `.venv\Scripts\python.exe`.

```powershell
python -m venv .venv
.venv\Scripts\python.exe -m pip install -r requirements.txt
.venv\Scripts\python.exe check_live.py --open
```

The Antigravity SDK uses `gemini-3.5-flash-lite` by default. Google rejected the course's original model for this new account and recommended [this replacement](https://ai.google.dev/gemini-api/docs/deprecations#gemini-2.5-flash-models). On accounts with access to the original model, set the server environment variable `GEMINI_MODEL=gemini-2.5-flash` to request it.

The SDK can read one supported section and propose an edit to that section. Hours, team, services, FAQ, welcome, contact and shared external links are supported. The prompt and relevant public content go to the provider. Never put credentials in a prompt, browser code or Git. The Gemini badge reflects configuration. A successful live test requires an actual response.

## Deploy on Render

The repository root includes [render.yaml](../render.yaml). Open the deployment link above, select the free plan and enter `GEMINI_API_KEY` only in Render's private environment field. The blueprint sets `CMS_REQUIRE_AI=1` to stop a misconfigured live deployment. It runs the offline tests during the build. Check `/healthz`, then try an actual prompt, review, cancel and save. The health endpoint alone cannot test model access.

For a manual Python web service, use branch `main`, root directory `final-project`, build command `python -m pip install -r requirements.txt && python app.py --setup && python -B -m unittest -q` and start command `python -u app.py`. Copy the environment settings from the blueprint. The server binds to `0.0.0.0` on `PORT` or 8000. The local launcher binds only to loopback.

In public demo mode each browser gets a separate copy. Saves survive a reload in that browser. Free instance storage can be cleared by a restart or redeploy. For lasting shared storage, use a persistent directory via `CMS_DATA` and a single process. For a private staff instance set `CMS_PASSWORD` and use the username `staff`. The public demo limits live requests and shares the provider quota. Use a restricted project key with a suitable quota.

## How one edit works

- **cms.html** and **cms.css** define the staff controls. Flexbox and media queries arrange the panel. The preview iframe is created outside the panel by **editor.js** so the team's original page styles stay separate.
- **editor.js**, **media.js** and **links.js** connect click targets to form fields. **studio.js** tracks the draft, history and review. **placements.js** and **bridge.js** connect the site preview to the editor.
- **app.py** handles HTTP. A direct edit goes to `/api/preview`. A typed request goes to `/api/ask`. Live requests pass through **cms_ai.py** and its two tools, `read_cms_data` and `propose_section_edit`. Neither tool can save.
- Python validates the proposal and signs the exact content, browser identity and saved revision. **Approve & Save** sends that preview to `/api/approve`. The server checks it again and replaces a JSON file under **drafts**. Cancel sends no approval.
- **initial.json** and **catalog.json** supply starting values. **content.py** builds the preview script in memory. **gallery.py** handles image validation and storage. The files in **site** are the [unchanged team snapshot](https://github.com/dokturbekov-a-auca-2022/mercymed-ultimate/tree/fdba7a000a958e4892c5cc6dad88af996d397ef3). No edit writes to that folder or publishes to the team website.

## Checks

```sh
python -B -m unittest -v
```

These tests cover markup restrictions, validation, staff approval, conflicting tabs, visitor isolation, uploads, localization and simulated agent calls. Install Node.js for the JavaScript runtime checks. To exercise a real configured key separately run `python check_live.py`. An optional browser suite uses temporary data and requires `python -m pip install playwright`, `python -m playwright install chromium` and then `python browser_smoke.py`.
