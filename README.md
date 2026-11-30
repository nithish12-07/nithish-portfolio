# Nithish Raja S — Personal Developer Portfolio

A responsive, dark/light-themed personal portfolio built with **React + Vite + Tailwind CSS + Framer Motion + Lucide React**, paired with a **Django REST Framework** backend for contact form persistence and email dispatch.

## Project Structure

- `fornten/` — React + Vite frontend
  - `src/data/portfolioData.js` — Central configuration & resume content
  - `src/assets/profile.jpg` — Profile photograph
  - `public/Nithish_Raja_S_Resume.pdf` — Downloadable resume PDF
  - `src/components/` — Modular section components (`Hero`, `About`, `Skills`, `Projects`, `Education`, `Certifications`, `Achievements`, `Contact`, `Navbar`, `Footer`)
- `myproject/` & `backend/` — Django + DRF API (`POST /api/contact/`, `GET /api/health/`)

## How to Run Locally

### 1. Start the Django Backend (Contact API)

```powershell
.\.venv\Scripts\python.exe manage.py migrate
.\.venv\Scripts\python.exe manage.py runserver 8000
```

By default, Django saves contact submissions to `db.sqlite3` (viewable in `/admin/`) and logs emails to the console (`console.EmailBackend`). To send real emails via SMTP, set:

- `DJANGO_EMAIL_BACKEND=django.core.mail.backends.smtp.EmailBackend`
- `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USE_TLS`
- `EMAIL_HOST_USER`, `EMAIL_HOST_PASSWORD`, `DEFAULT_FROM_EMAIL`

### 2. Start the React Frontend

```powershell
cd fornten
npm install
npm run dev
```

Vite proxies `/api/*` requests directly to `http://127.0.0.1:8000`. If the Django server is offline, the contact form displays a clear error notice with a pre-filled `mailto:` fallback (never a fake success message).

## Updating Your Personal Assets & Links

1. **Profile Photo**: Replace `fornten/src/assets/profile.jpg` with your updated photo (keep the filename or update the import in `fornten/src/data/portfolioData.js`).
2. **Resume PDF**: Replace `fornten/public/Nithish_Raja_S_Resume.pdf`.
3. **LinkedIn & GitHub URLs**: Edit `personal.linkedinUrl` and `personal.githubUrl` in `fornten/src/data/portfolioData.js`.
4. **Certificate Images**: Place certificate images inside `fornten/public/certificates/` and set each `image` path inside `certifications` in `fornten/src/data/portfolioData.js` (e.g., `image: '/certificates/python.jpg'`).
5. **Project Links**: Add `githubUrl` or `liveUrl` in `projects` inside `fornten/src/data/portfolioData.js` when ready.
