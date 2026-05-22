# TraceX Setup Guide

## Prerequisites

- Node.js 18+ and npm
- MongoDB Atlas account or local MongoDB
- Google Cloud Console project (for OAuth)

## Quick Start

### 1. Environment Setup

Copy the environment template and update with your credentials:

```bash
cp .env.example .env
```

**Required environment variables:**
- `MONGO_URI` - MongoDB connection string
- `VITE_GOOGLE_CLIENT_ID` - Google OAuth Client ID (get from [Google Console](https://console.cloud.google.com/))

### 2. Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### 3. Seed Database (First Time Only)

Populate the database with sample data and create admin account:

```bash
cd backend
npm run seed
```

**Default Admin Login:**
- Email: `admin@tracex.com`
- Password: `adminpass`

⚠️ **Change this password immediately after first login!**

### 4. Start Development Servers

**Terminal 1 - Backend (TypeScript/Express):**
```bash
cd backend
npm run dev
# Runs on http://localhost:3001
```

**Terminal 2 - Frontend (React/Vite):**
```bash
cd frontend
npm run dev
# Runs on http://localhost:3000
```

## Access Points

- **Website:** http://localhost:3000
- **Admin Dashboard:** http://localhost:3000/admin
- **API Docs:** Endpoints at http://localhost:3001/api/

## Key Features

✅ Admin authentication (Email & Google OAuth)
✅ Real-time notifications (Socket.io)
✅ Appointment management
✅ Contact form submissions
✅ Mentorship applications
✅ Admin dashboard with stats & filtering

## Project Structure

```
backend/
  src/
    server.ts                 # Main Express server
    config/db.ts             # MongoDB connections
    models/                  # Mongoose schemas
    routes/                  # API endpoints
    middleware/              # Auth, validation
    utils/                   # Helpers, logging
frontend/
  src/
    pages/                   # Route pages
    components/              # React components
    context/                 # Auth context
    services/api.ts          # API client
    hooks/useSocket.ts       # WebSocket hook
```

## Available Scripts

**Backend:**
```bash
npm run dev       # Development with ts-node-dev
npm run build     # Compile TypeScript
npm start         # Run compiled code
npm run seed      # Seed database with sample data
```

**Frontend:**
```bash
npm run dev       # Development server
npm run build     # Production build
npm run lint      # Run ESLint
npm run preview   # Preview production build
```

## Troubleshooting

**MongoDB Connection Error:**
- Verify MongoDB URI in `.env`
- Ensure IP whitelist includes your current IP (MongoDB Atlas)
- Check database credentials

**Google OAuth Not Working:**
- Add `VITE_GOOGLE_CLIENT_ID` to `.env`
- Ensure authorized origins in Google Console: `http://localhost:3000`

**Port Already in Use:**
- Backend: Change `PORT` in `.env`
- Frontend: Vite will prompt to use another port

**Seed Script Fails:**
- Ensure MongoDB is running and accessible
- Check `MONGO_URI` is correct
- Database should be empty on first seed

## Production Deployment

1. Build frontend: `cd frontend && npm run build`
2. Build backend: `cd backend && npm run build`
3. Update `.env` with production values
4. Run backend: `npm start` (uses compiled `dist/server.js`)
5. Serve frontend from `frontend/dist` directory

## Security Checklist

- [ ] Change default admin password
- [ ] Update `SECRET_KEY` in production
- [ ] Set `VITE_API_URL` to production domain
- [ ] Enable HTTPS on production
- [ ] Whitelist MongoDB Atlas IPs
- [ ] Set strong `MONGO_URI` password
- [ ] Update Google OAuth redirect URIs

## Support

For issues or questions, check:
- Backend logs in terminal
- Browser console (F12)
- MongoDB Atlas dashboard for connection status
