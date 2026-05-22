# TraceX - Premium Mentorship & Career Guidance Platform

![TraceX](frontend/index.html)

## Overview

TraceX is a modern, full-stack web platform connecting students with expert mentors from top-tier institutions. It provides:

- **1-on-1 Mentorship** - Personalized guidance for career paths
- **Board Exam Preparation** - Targeted study resources
- **Competitive Exam Coaching** - JEE, NEET, and other preparations
- **Admin Dashboard** - Manage appointments, contacts, and mentorship requests
- **Real-time Notifications** - Socket.io powered live updates

## Tech Stack

**Frontend:**
- React 18 + TypeScript
- Vite (modern bundler)
- Tailwind CSS + Lucide React
- Socket.io client
- Axios for API calls

**Backend:**
- Node.js + Express
- TypeScript
- MongoDB (Mongoose)
- Socket.io for real-time features
- JWT authentication
- Helmet, CORS, Rate limiting

**Database:**
- MongoDB Atlas (multi-database architecture)
- Separate databases for data isolation:
  - `appointments_db` - Booking management
  - `contacts_db` - Contact submissions
  - `mentorship_db` - Mentorship applications
  - `admin_db` - Admin accounts

## Quick Start

See [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed installation and configuration instructions.

### 30-Second Start

```bash
# 1. Copy environment template
cp .env.example .env

# 2. Update .env with your MongoDB URI and Google OAuth ID
# nano .env

# 3. Install backend dependencies
cd backend && npm install

# 4. Seed database (creates admin account)
npm run seed

# 5. Start backend
npm run dev

# 6. In another terminal, start frontend
cd frontend && npm install && npm run dev
```

Visit: http://localhost:3000

**Default Admin Login:**
- Email: `admin@tracex.com`
- Password: `adminpass`

## Project Structure

```
tracex/
├── backend/                    # Express.js + TypeScript backend
│   ├── src/
│   │   ├── server.ts          # Main server entry
│   │   ├── config/db.ts       # MongoDB connections
│   │   ├── models/            # Mongoose schemas
│   │   │   ├── Admin.ts
│   │   │   ├── Appointment.ts
│   │   │   ├── Contact.ts
│   │   │   └── Mentorship.ts
│   │   ├── routes/            # API endpoints
│   │   │   ├── admin.ts       # Auth & admin operations
│   │   │   ├── appointments.ts
│   │   │   ├── contacts.ts
│   │   │   ├── mentorship.ts
│   │   │   └── seed.ts        # Database seeding
│   │   ├── middleware/auth.ts # JWT authentication
│   │   └── utils/             # Logging, notifications
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/                   # React + Vite frontend
│   ├── src/
│   │   ├── main.tsx           # Entry point
│   │   ├── App.tsx            # Root component with routing
│   │   ├── pages/             # Page components
│   │   │   ├── Home.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Services.tsx
│   │   │   ├── Mentors.tsx
│   │   │   ├── AdminLogin.tsx
│   │   │   └── AdminDashboard.tsx
│   │   ├── components/        # Reusable components
│   │   ├── context/AuthContext.tsx   # Auth state
│   │   ├── services/api.ts    # API client
│   │   └── hooks/useSocket.ts # WebSocket hook
│   ├── package.json
│   ├── vite.config.ts
│   └── tailwind.config.js
│
├── .env                        # Environment variables
├── .env.example               # Template for .env
├── SETUP_GUIDE.md            # Detailed setup instructions
└── README.md                 # This file
```

## API Endpoints

### Authentication
- `POST /api/admin/login` - Email/password login
- `POST /api/admin/google-login` - Google OAuth login
- `GET /api/admin/me` - Get current admin (protected)

### Appointments
- `GET /api/appointments` - List all appointments
- `POST /api/appointments` - Create appointment
- `PATCH /api/appointments/:id` - Update status
- `DELETE /api/appointments/:id` - Delete appointment

### Contacts
- `GET /api/contacts` - List contact submissions
- `POST /api/contacts` - Submit contact form
- `PATCH /api/contacts/:id` - Mark as read/replied

### Mentorship
- `GET /api/mentorship` - List mentorship applications
- `POST /api/mentorship` - Submit application
- `PATCH /api/mentorship/:id` - Update status

### Admin
- `GET /api/admin/stats` - Get dashboard statistics

### Health
- `GET /health` - Server health check

## Authentication

The platform uses JWT tokens for API authentication:

1. User logs in via email/password or Google OAuth
2. Server returns JWT token
3. Frontend stores token in localStorage
4. API client auto-injects token in `Authorization: Bearer {token}` header
5. Backend validates token before processing requests

**Protected Routes:**
- `/admin/dashboard` - Requires admin login
- All `/api/admin/*` endpoints - JWT validation required

## Real-time Features

Socket.io enables real-time updates:

- Admin receives instant notifications for new appointments, contacts, mentorship requests
- Dashboard automatically refreshes with new data
- Notification bell shows unread counts

## Database Schema

### Admin
```typescript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  googleId?: String,
  role: 'admin' | 'superadmin',
  createdAt: Date,
  updatedAt: Date
}
```

### Appointment
```typescript
{
  name: String,
  email: String,
  phone: String,
  dateTime: Date,
  service: String,
  message?: String,
  status: 'pending' | 'confirmed' | 'cancelled',
  isRead: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Contact
```typescript
{
  name: String,
  email: String,
  phone: String,
  subject: String,
  message: String,
  status: 'new' | 'replied' | 'archived',
  isRead: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Mentorship
```typescript
{
  name: String,
  email: String,
  phone: String,
  examInterest: String,
  educationLevel: String,
  courseInterest: String,
  questions?: String,
  status: 'pending' | 'interviewed' | 'accepted' | 'rejected',
  isRead: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## Development

### Code Quality

- TypeScript for type safety
- ESLint for code consistency
- Strict mode enabled

### Debugging

Backend logs available in terminal where `npm run dev` is running.

Frontend console accessible via browser DevTools (F12).

### Git Workflow

```bash
git clone <repo>
cd tracex
# Follow SETUP_GUIDE.md to get started
```

## Known Issues & Limitations

- ✅ **Fixed:** TypeScript moduleResolution deprecation warnings
- ✅ **Fixed:** Missing environment variables
- **Note:** Legacy files (server.js, app.py, routes/) are not used - kept for reference only

## Production Deployment

1. **Build frontend:**
   ```bash
   cd frontend && npm run build
   ```

2. **Build backend:**
   ```bash
   cd backend && npm run build
   ```

3. **Deploy:**
   - Frontend: Deploy `frontend/dist` to static host (Vercel, Netlify, etc.)
   - Backend: Run `npm start` on Node.js server

4. **Environment:**
   - Set production MongoDB URI
   - Update `VITE_API_URL` to production domain
   - Configure Google OAuth redirect URIs
   - Enable HTTPS

## Security

- Passwords hashed with bcryptjs
- JWT tokens with 8-hour expiration
- Helmet.js for HTTP headers
- CORS configured for frontend origin
- Rate limiting on API routes
- Input validation on all endpoints

## Performance

- Socket.io for real-time without polling
- Database indexes on frequently queried fields
- Separate databases for horizontal scalability
- Vite for fast development and optimized production builds

## License

ISC

## Support

For setup issues, see [SETUP_GUIDE.md](SETUP_GUIDE.md).

For development questions, check the codebase structure and inline comments.

---

**Status:** Production Ready (with environment configuration)

Last Updated: May 2026
