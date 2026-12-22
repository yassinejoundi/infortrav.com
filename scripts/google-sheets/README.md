# Google Sheets bridge

The site already stores requests locally. To connect the live Google Sheet, deploy `Code.gs` as a Google Apps Script web app.

1. Open [Google Apps Script](https://script.google.com/) and create a project.
2. Replace the starter code with `Code.gs`.
3. Open **Project Settings**, add script properties named `GOOGLE_SHEETS_ID` and `GOOGLE_APPS_SCRIPT_TOKEN`. Copy their values from `.env.local`.
4. Deploy as a web app that executes as you. Allow access to anyone so the public contact form can submit. The random token protects reads and writes.
5. Copy the deployed `/exec` URL into `GOOGLE_APPS_SCRIPT_URL` in `.env.local`, then restart Next.js.

The script reads and appends rows in the `Demandes` tab. Keep the web-app token private. Do not put it in client code or commit it.

When the URL is empty, requests are stored in `.local-data/quote-requests.ndjson` for local development. When the URL is set, a Google Sheets error is returned to the contact form and does not report a successful submission.
