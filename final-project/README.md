# MercyMed staff editor

Askar Dokturbekov · AUCA COM360 · Individual final project

Reception staff open the real MercyMed website, click a blue box, change it, check a preview and save. No coding is needed.

- Live editor: https://mercymed-askar-cms.onrender.com/cms.html
- Clean visitor site: https://mercymed-askar-cms.onrender.com/site/index.html

## Run it on Windows, macOS or Linux

Open a terminal in `final-project` with Python 3.10 or newer. Offline mode needs no installation and no key.

```sh
python app.py --setup
python app.py --offline --open
```

The first command checks the code. The second opens http://127.0.0.1:8000/cms.html. Press Ctrl+C to stop. Do not open `cms.html` directly, because Python fills in the page.

For live AI, install the SDK in a virtual environment, set `GEMINI_API_KEY` in the terminal and run `python app.py`. The course asks for `gemini-2.5-flash`, but Google does not offer it to this project's key, so the model is `gemini-3.5-flash-lite`. Set `GEMINI_MODEL` to use another one. The badge beside Ask AI says Gemini or Offline.

## Use it

1. Click any text, picture or dashed blue box on the page. It gets a solid border, and the panel shows **You are editing** with its fields.
2. Change the fields, or press **Remove**. To add an entry, press the **+ Add** button under its list. This uses 0 AI tokens.
3. Press **Preview changes**. The page looks exactly as visitors will see it, without blue boxes. Nothing is saved yet.
4. Press **Approve & Save**, or **Cancel** to keep the old content. A preview expires after 30 minutes.
5. Press **Close editor** to see the clean visitor site.

| Section | Add, edit, remove | Where it appears |
| --- | --- | --- |
| Opening hours | Yes | Home, Contact, header and footer |
| Team cards | Yes | Home and Doctors |
| Services (extra 1) | Yes | Services and footer |
| FAQ (extra 2) | Yes | Home and Contact |
| Contact (extra 3) | Yes | Home, Contact, header and footer |
| Welcome, Links | Edit only | Home and all matching links |
| Page text, Page picture | Edit only | Any other text or picture on the seven pages |

The top menu moves between pages. Click the menu word of the page you are on to change that word. An empty page text or picture brings back the team's original.

An address, phone number or opening time inside a sentence opens the entry that keeps it, so it is stored once and changes everywhere.

The main address and phone can be edited but not removed, because the header needs them.

## Class examples

Type these into **Ask AI in Plain English**. They also work offline.

| Request | Result |
| --- | --- |
| Set Saturday 10:00 to 14:00 | Saturday appears in the preview |
| Add Dr. Timur as Dentist | One new team card appears in the preview |
| Set Saturday 10:00 to 27:00 | Blocked fake time, before any AI call |

## Files

| File | Job |
| --- | --- |
| `cms.html` | Page and panel templates. Only class HTML tags |
| `cms.css` | Flexbox layout, blue boxes and phone layout |
| `app.py` | Server, page filling, checks, previews, storage and AI tools |
| `requirements.txt` | Google Antigravity SDK |
| `README.md` | This guide |

`site/` is the team's website and is never changed. Python reads its pages, words and pictures, puts in the saved content and sends the result. In the editor, Python sends a smaller copy of the team's sizes, so the whole desktop page fits beside the panel. The CMS uses no JavaScript, so the team's scripts are not run either.

Two things to know when reading the code. Python wraps the panel fields in an HTML `form` tag, because a form is how a browser sends data without JavaScript. The page itself keeps the team's own tags, icons and styles.

## How a save works

1. The browser sends the form with POST. Opening a page uses GET and never changes data.
2. `validate()` checks the change. The same rules are used for staff, for the AI and again at approval.
3. The change waits as a preview for this browser only.
4. **Approve & Save** checks the version number, so an old tab cannot overwrite newer work. Then only that one section is replaced.

The AI has two tools. `read_cms_data` reads one section and `propose_section_edit` suggests one change. It cannot save.

## Supabase

Online, approved content is kept in one Supabase row, so it stays after Render restarts and is the same on every device. Run this once in the Supabase SQL Editor:

```sql
create table if not exists public.cms_state (
  id text primary key,
  data jsonb not null
);
alter table public.cms_state enable row level security;
```

Do not add a row by hand. The first save creates the row `mercymed`. Row level security has no public policy, so only the server's secret key can read or write.

Offline mode, or missing Supabase settings, uses SQLite in `~/.mercymed-com360`. Set `CMS_DATA` to use another folder.

## Render

- Root directory `final-project`, build `pip install -r requirements.txt`, start `python -u app.py`, health path `/healthz`
- Environment: `GEMINI_API_KEY`, `GEMINI_MODEL`, `SUPABASE_URL`, `SUPABASE_KEY`. Keep the values in Render only.
- `/healthz` shows the commit, the AI model and the storage in use.

## Limits

- The editor is public so that it can be graded. Anyone with the link can change the shared content. Set `CMS_PASSWORD` in Render after grading to ask for a login (username `staff`). This also locks the visitor pages.
- The CMS shows the English site. The team's search, booking form, map, language buttons and doctor filters need JavaScript, so this version shows links, a phone number and a photo there instead.
- Never type patient information into the editor or the AI box.
