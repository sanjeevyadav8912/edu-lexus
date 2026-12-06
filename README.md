# EduNexus – MERN Learning Management System

An original capstone starter application built with MongoDB, Express, React and Node.js.

## Requirements
- Node.js 18+
- MongoDB local instance or MongoDB Atlas
- npm

## Folder structure
- `server/` Express REST API, MongoDB models, JWT authentication and role-based authorization
- `client/` React + Vite frontend

## Run locally

### 1. Backend
```bash
cd server
npm install
cp .env.example .env
# Set MONGO_URI and JWT_SECRET in .env
npm run dev
```
The API runs at `http://localhost:5000`.

### 2. Frontend
Open a second terminal:
```bash
cd client
npm install
cp .env.example .env
npm run dev
```
Open the Vite URL (normally `http://localhost:5173`).

## First admin account
Register normally, then promote your account in MongoDB:
```js
db.users.updateOne({ email: "your@email.com" }, { $set: { role: "admin" } })
```
Never expose database credentials or JWT secrets in frontend code.

## Main API routes
- `/api/auth` – register, login, current user, profile, password
- `/api/courses` – catalogue, course details, create/update/publish
- `/api/enrollments` – enrol and list enrolled courses
- `/api/lessons` – lesson completion and course progress
- `/api/assignments` – assignment creation, submissions and grading
- `/api/quizzes` – quiz creation, attempts and results
- `/api/notifications` – user notifications
- `/api/admin` – platform overview, user management, category management

## Notes
This is a complete educational capstone foundation with working core workflows. Before public production deployment, add cloud file storage (for example S3/Cloudinary), email verification, password-reset email delivery, rate limiting, audit logging, automated tests, backups and deployment secrets. File/resource URLs can currently be supplied as links or text; the API does not store uploaded binaries.
