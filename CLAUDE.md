# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Spendly is a personal expense tracker (amounts in ₹) built with Flask, Jinja2, plain CSS/JS and SQLite. It is a step-by-step learning project: parts of it are intentionally unbuilt stubs for the student to implement, so implement only the step you are asked for.

## Commands

Use the venv's executables directly; activating the venv does not persist between shell commands.

```bash
venv/bin/pip install -r requirements.txt
venv/bin/python app.py                                      # debug server on http://127.0.0.1:5001
venv/bin/python -m pytest                                   # all tests
venv/bin/python -m pytest tests/test_auth.py::test_name     # a single test (example path)
```

There are no tests yet and no linter or build step configured. Use `python -m pytest` rather than `venv/bin/pytest` so the project root is on `sys.path` and `from app import app` resolves. `pytest-flask` is installed; its `client` fixture needs an `app` fixture, which you would define in a `conftest.py`.

## Architecture

- `app.py` holds the whole Flask app: the security-header hook and every route. Stub routes return a "coming in Step N" string.
- `database/db.py` is a stub (Step 1). Its intended interface is `get_db()` (SQLite connection with `row_factory` and foreign keys enabled), `init_db()` (`CREATE TABLE IF NOT EXISTS`) and `seed_db()` (development sample data). `expense_tracker.db` is the gitignored database filename.
- All pages extend `templates/base.html`, which provides the navbar, footer and the `title`, `head`, `content` and `scripts` blocks.
- The login and register forms already POST to `/login` and `/register` and display an `error` template variable, but those routes accept only GET so far.

## Content Security Policy

The `CSP` list in `app.py` applies to every response and constrains how the frontend can be written:

- No inline `<script>`, `on*=` handlers, `<style>` blocks or `style=""` attributes; the browser blocks them. Put code in `static/`. This is why the landing page's mock bar widths are CSS classes (`w-72`, `w-52`).
- Any new external origin (script, image, iframe, font, fetch) must be added to the matching directive. Currently only Google Fonts, `i.ytimg.com` thumbnails and `youtube-nocookie.com` frames are allowed.

## Frontend

- `static/js/main.js` is loaded on every page and drives the landing page's YouTube popup. It returns early when the modal is absent, so code appended after that check inside the same function will not run on other pages.
- `static/css/style.css` is a single stylesheet with banner-commented sections. Reuse the colour, font and radius variables in `:root`; responsive overrides (900px, 600px) sit at the end.

## Promises made to users

`privacy.html` and `security.html` describe behaviour that the features being built must honour: passwords stored only as salted hashes, only essential cookies (no advertising or cross-site tracking), and account and expense data deletable on request. If behaviour changes, update those pages and the policy's "Last updated" date.
