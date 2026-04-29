# Leapfrog - Premium Job Portal

Leapfrog is a modern full-stack job portal inspired by LinkedIn, Indeed, and Glassdoor.

## Tech Stack
- Frontend: React (Vite), Tailwind CSS, Redux Toolkit, React Router, Axios, Framer Motion
- Backend: Node.js, Express, JWT, bcrypt, Multer, Socket.io
- Database: PostgreSQL + Prisma ORM

## Structure
- `client/` frontend app
- `server/` backend API and Prisma schema

## Key Features
- Role-based authentication (user, recruiter, admin)
- Job browsing, posting, and applications
- Profiles, messaging, notifications, subscriptions
- Admin analytics endpoints
- Secure API with Helmet, CORS, rate limiting

## Setup
1. Copy `.env.example` to `.env` and configure.
2. Install deps:
   - `cd server && npm install`
   - `cd ../client && npm install`
3. Prisma:
   - `cd ../server`
   - `npx prisma generate`
   - `npx prisma migrate dev --name init`
4. Run apps:
   - Server: `npm run dev`
   - Client: `npm run dev`

## Deployment Guide
- Deploy PostgreSQL on managed service (Neon/Supabase/RDS)
- Deploy backend (Render/Railway/Fly) with env vars
- Deploy frontend (Vercel/Netlify) with `VITE_API_URL`
- Enable HTTPS and secure cookie flags

