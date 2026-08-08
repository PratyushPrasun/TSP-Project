# Portfolio Website (MERN Stack)

A full-stack portfolio website with a public-facing site and an admin dashboard for content management.

## Tech Stack

- **Frontend:** React (Vite), Tailwind CSS, Framer Motion, React Router
- **Backend:** Node.js, Express.js, MongoDB, Mongoose
- **Auth:** JWT + bcrypt
- **Images:** Cloudinary + Multer

## Project Structure

```
PortfolioTsp/
├── backend/         # Express API server
│   ├── config/      # DB & Cloudinary config
│   ├── controllers/ # Route handlers
│   ├── middlewares/  # Auth, error, upload middleware
│   ├── models/      # Mongoose schemas
│   ├── routes/      # API routes
│   ├── utils/       # Token gen, Cloudinary helpers
│   └── server.js    # Entry point
└── frontend/        # React (Vite) app
    └── src/
        ├── components/
        │   ├── public/   # Portfolio sections
        │   └── admin/    # Admin editors
        ├── context/      # Auth context
        ├── pages/        # Home, Dashboard, 404
        ├── routes/       # ProtectedRoute
        └── services/     # Axios instance
```

## Setup

### 1. Clone & Install

```bash
# Backend
cd backend
npm install

# Frontend
cd frontend
npm install
```

### 2. Environment Variables

**Backend** — create `backend/.env`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/portfolio
JWT_SECRET=your_jwt_secret_here
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=yourpassword123
```

**Frontend** — create `frontend/.env`:
```
VITE_API_URL=http://localhost:5000
```

### 3. Run

```bash
# Terminal 1 — Backend
cd backend
npm run dev

# Terminal 2 — Frontend
cd frontend
npm run dev
```

The admin account is **auto-created on first server startup** using the `ADMIN_EMAIL` and `ADMIN_PASSWORD` from your `.env` file.

### 4. Access

- **Portfolio:** http://localhost:5173
- **Admin Login:** http://localhost:5173/admin/login
- **API:** http://localhost:5000

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/login` | No | Admin login |
| GET | `/api/auth/me` | Yes | Admin profile |
| GET | `/api/hero` | No | Get hero section |
| PUT | `/api/hero` | Yes | Update hero section |
| GET | `/api/about` | No | Get about section |
| PUT | `/api/about` | Yes | Update about section |
| GET | `/api/skills` | No | Get all skills |
| POST | `/api/skills` | Yes | Add skill |
| PUT | `/api/skills/:id` | Yes | Update skill |
| DELETE | `/api/skills/:id` | Yes | Delete skill |
| GET | `/api/projects` | No | Get all projects |
| POST | `/api/projects` | Yes | Add project |
| PUT | `/api/projects/:id` | Yes | Update project |
| DELETE | `/api/projects/:id` | Yes | Delete project |
| GET | `/api/experiences` | No | Get all experiences |
| POST | `/api/experiences` | Yes | Add experience |
| PUT | `/api/experiences/:id` | Yes | Update experience |
| DELETE | `/api/experiences/:id` | Yes | Delete experience |
| GET | `/api/education` | No | Get all education |
| POST | `/api/education` | Yes | Add education |
| PUT | `/api/education/:id` | Yes | Update education |
| DELETE | `/api/education/:id` | Yes | Delete education |

## Notes

- **Contact section** is hardcoded in `frontend/src/components/public/Contact.jsx` — edit it directly with your real info.
- No contact form, no message model, no email service — by design.
- Single admin user only, no public registration.
