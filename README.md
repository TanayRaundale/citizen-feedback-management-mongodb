# Citizen Feedback Management System

A full-stack web application that lets citizens submit civic complaints/feedback (with photos and location) to the relevant municipal department, and lets department admins track, filter, and resolve them — with real-time status updates pushed back to the citizen.

Built with the **MERN**-style stack: React (Vite) on the frontend, Node.js/Express on the backend, and MongoDB for storage, with Socket.IO for real-time notifications.

---

## Features

### Citizen (User)
- Register/login with a hashed password + JWT-based session.
- Submit feedback/complaints with:
  - Name, email, department, and message
  - Multiple image uploads (via Multer)
  - Geolocation (latitude/longitude) tagging at time of submission
- View personal complaint history and live status (Pending / Resolved / Rejected).
- Receive **real-time notifications** the moment an admin updates or deletes their complaint (via Socket.IO rooms keyed by user email).

### Admin
- Register/login per department, with a separate JWT-protected session.
- View all complaints, or filter to just their own department's complaints.
- Update a complaint's status (Pending → Resolved/Rejected) or delete it.
- View the exact submission location on **Google Maps** from a complaint's coordinates.
- View uploaded images attached to a complaint.

### Departments supported out of the box
🚌 Transport · 💧 Water · ⚡ Electricity · 🗑️ Waste Management

---

## Tech Stack

**Frontend** (`/frontend`)
- React 19 + React Router 7
- Vite
- Tailwind CSS 4
- Axios
- Socket.IO client
- lucide-react (icons)

**Backend** (`/server`)
- Node.js + Express 5
- MongoDB + Mongoose
- Socket.IO (real-time status notifications)
- JWT (`jsonwebtoken`) for auth, `bcrypt` for password hashing
- Multer for image upload handling
- `express-async-handler` for cleaner async error handling

---

## Project Structure

```
citizen-feedback-management-mongodb/
├── frontend/                  # React + Vite client
│   └── src/
│       ├── components/        # FeedbackForm, AdminHome, UserHistory, Login/Register pages, etc.
│       └── utils/socket.js    # Socket.IO client setup
└── server/                    # Express API
    ├── config/db.js           # MongoDB connection
    ├── controllers/           # UserController, AdminControllers, FeedbackControllers
    ├── middlewares/           # JWT auth middleware, error handler
    ├── models/                # User, Admin, Feedback (Mongoose schemas)
    ├── routes/                # UserRoutes, AdminRoutes
    ├── uploads/                # Uploaded complaint images (served statically)
    └── server.js               # App entry point, Express + Socket.IO setup
```

---

## API Overview

### User routes (`/user`)
| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/registerUser` | Register a new citizen account | — |
| POST | `/loginUser` | Login, returns JWT | — |
| GET | `/profile` | Get logged-in user's profile | ✅ |
| GET | `/gethistory` | Get all feedback submitted by the logged-in user | ✅ |
| POST | `/createfeedback` | Submit new feedback (supports image upload) | ✅ |

### Admin routes (`/admin`)
| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/registeradmin` | Register a new admin (tied to a department) | — |
| POST | `/adminlogin` | Login, returns JWT | — |
| GET | `/getfeedback` | Get all feedback across departments | — |
| GET | `/getfeedbackbydept` | Get feedback for the logged-in admin's department | ✅ (admin) |
| PATCH | `/updatefeedback/:id` | Update a complaint's status | — |
| DELETE | `/deletefeedback/:id` | Delete a complaint | — |

> Note: routes marked with ✅ require a `Authorization: Bearer <token>` header.

---

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB running locally (defaults to `mongodb://localhost:27017/feedbackdb`)

### 1. Clone the repo
```bash
git clone https://github.com/TanayRaundale/citizen-feedback-management-mongodb.git
cd citizen-feedback-management-mongodb
```

### 2. Backend setup
```bash
cd server
npm install
```

Create a `.env` file in `/server` with:
```
PORT=3000
JWT_SECRET=your_jwt_secret_here
```

Start the server:
```bash
npm run dev     # with nodemon
# or
npm start
```
The API runs on `http://localhost:3000` by default.

### 3. Frontend setup
```bash
cd ../frontend
npm install
npm run dev
```
The client runs on `http://localhost:5173` by default (Vite's default port, also whitelisted in the server's CORS/Socket.IO config).

---

## How Real-Time Updates Work

1. On login, the client joins a Socket.IO "room" named after the user's email.
2. When an admin updates or deletes a complaint, the server emits a `feedbackStatusUpdate` event to that specific room.
3. The citizen's UI receives the update instantly, without needing to refresh or poll.

---

## Roadmap / Possible Improvements
- Move the MongoDB connection string into an environment variable instead of hardcoding `localhost`.
- Add file-type/size validation on image uploads.
- Add pagination for admin feedback lists.
- Add unit/integration tests.

---

## License
No license specified yet — add one (e.g. MIT) if you intend this to be reused by others.
