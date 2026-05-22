# Legacy Code - Safe to Remove

These files are part of previous implementations and are **NOT used** by the current TraceX application. They can be safely deleted.

## Server Files (Not Used)

### ❌ `server.js` (Express with SQLite)
- **Why kept:** Old Node.js implementation
- **Replaced by:** `backend/src/server.ts` (TypeScript with MongoDB)
- **Status:** DEPRECATED

### ❌ `app.py` (Flask backend)
- **Why kept:** Old Python implementation
- **Replaced by:** `backend/src/server.ts` (TypeScript Express)
- **Status:** DEPRECATED

### ❌ `database.py`
- **Why kept:** Used with Flask implementation
- **Replaced by:** MongoDB with Mongoose (in backend)
- **Status:** DEPRECATED

## Route Files (Not Used)

### ❌ `routes/` folder
Contains Python Flask blueprints:
- `routes/__init__.py`
- `routes/admin.py`
- `routes/api.py`
- `routes/auth.py`
- `routes/pages.py`

**Replaced by:**
- `backend/src/routes/admin.ts` - Admin authentication
- `backend/src/routes/appointments.ts` - Appointments
- `backend/src/routes/contacts.ts` - Contacts
- `backend/src/routes/mentorship.ts` - Mentorship

## Other Legacy Files

### ⚠️ `replace-logos.js`
- **Purpose:** Utility script (unclear usage)
- **Recommendation:** Remove unless actively used

### ⚠️ `seed_extra_data.py`
- **Purpose:** Python script for seeding (deprecated)
- **Replaced by:** `backend/src/routes/seed.ts` (TypeScript)
- **Recommendation:** Remove

### ⚠️ `config.py`
- **Purpose:** Python Flask configuration
- **Replaced by:** `.env` file and `backend/src/config/db.ts`
- **Recommendation:** Remove (keep `.env` instead)

## Public Folder (Legacy Frontend)

### ⚠️ `public/` folder (HTML files)
Contains static HTML files:
- `public/*.html` (index.html, contact.html, etc.)
- `public/css/style.css`
- `public/js/main.js`

**Replaced by:** Modern React frontend in `frontend/` folder

**Recommendation:** Remove (use `frontend/` instead)

## Flask Session Folder

### ❌ `flask_session/`
- **Purpose:** Flask session storage
- **Status:** No longer needed with JWT authentication
- **Recommendation:** Remove

## Cleanup Checklist

To clean up the project, you can safely delete:

```bash
# Remove legacy server files
rm server.js
rm app.py
rm database.py

# Remove legacy routes
rm -r routes/

# Remove legacy scripts
rm config.py
rm seed_extra_data.py
rm replace-logos.js

# Remove legacy frontend
rm -r public/

# Remove Flask session folder
rm -r flask_session/
```

## What to Keep

✅ **Keep these folders:**
- `backend/` - Active TypeScript/Express backend
- `frontend/` - Active React/Vite frontend

✅ **Keep these files:**
- `.env` - Environment configuration
- `.env.example` - Template for setup
- `README.md` - Project documentation
- `SETUP_GUIDE.md` - Setup instructions
- `package.json` - Root package info (if needed for monorepo)

## Current Architecture

After cleanup, the project structure will be:

```
tracex/
├── backend/                    # Express.js + TypeScript (ACTIVE)
│   ├── src/
│   ├── package.json
│   └── tsconfig.json
├── frontend/                   # React + Vite (ACTIVE)
│   ├── src/
│   ├── package.json
│   └── tsconfig.json
├── .env
├── .env.example
├── README.md
├── SETUP_GUIDE.md
└── LEGACY_FILES.md (this file)
```

## Important Notes

⚠️ **Before removing files:**
1. Ensure no active code references these files
2. Back up your repository (git has full history anyway)
3. If unsure about a file, leave it until you're certain

ℹ️ **If you need reference code:** 
- Git history maintains all removed files
- Can always restore with: `git checkout HEAD~N -- filename`

---

The current active implementation uses:
- **Node.js + Express + TypeScript** for backend (modern & maintainable)
- **React + Vite + TypeScript** for frontend (fast & reactive)
- **MongoDB** for database (scalable)

All legacy files from previous iterations are safe to remove.
