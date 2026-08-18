<p align="center">
  <img src="https://img.shields.io/badge/🏋️_FitGuard_AI-Train_Smarter._Move_Safer.-blue?style=for-the-badge&labelColor=0d1117&color=3384ff" alt="FitGuard AI" />
</p>

<h1 align="center">FitGuard AI</h1>
<p align="center">
  <strong>AI-Powered Fitness & Sports Safety Coach</strong><br/>
  Real-time exercise form analysis using computer vision — no expensive equipment, no personal trainer fees.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/TailwindCSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Node.js-Express-339933?style=flat-square&logo=node.js&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=flat-square&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/MediaPipe-Pose_Detection-4285F4?style=flat-square&logo=google&logoColor=white" />
</p>

---

## 🎯 Problem Statement

College students, beginners, and amateur athletes often exercise **without professional guidance**, leading to poor form, injuries, and ineffective workouts. Professional coaching is expensive and inaccessible to most.

**FitGuard AI** uses **AI-powered computer vision** to provide **real-time exercise analysis**, form correction, and safety monitoring — democratizing access to quality fitness coaching through just a webcam.

---

## ✨ Key Features

### 🤖 AI Coach (Computer Vision)
- **Real-time pose detection** using Google MediaPipe directly in the browser
- **Exercise recognition** — Squats, Push-ups, Planks, and Jumping Jacks
- **Form analysis** with angle-based state machines for accurate rep counting
- **Live feedback** — posture corrections, depth cues, alignment warnings
- **Form & safety scores** calculated per session
- **Zero server processing** — all AI runs client-side for privacy and speed

### 📊 Workout Tracking & Analytics
- Automatic workout logging with rep counts (correct vs. incorrect)
- Per-exercise breakdowns and session history
- 7-day weekly trend visualization
- Form score progression over time
- Recharts-powered interactive charts

### 🛡️ Safety System
- Maximum rep / duration safeguards
- Rest reminders after configurable rep thresholds
- Hydration reminders on timed intervals
- Form score warnings when technique degrades
- Warm-up and cool-down duration tracking

### 👥 Multi-Role System
- **Athletes** — Track workouts, view progress, get AI coaching
- **Coaches** — View athlete roster, send recommendations
- **Admins** — Full system access

### 🔐 Authentication & Security
- JWT-based authentication with secure httpOnly tokens
- Bcrypt password hashing (12 salt rounds)
- Role-based access control middleware
- Protected routes on both frontend and backend

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                   Frontend (React + Vite)                │
│                                                         │
│  Landing ─► Auth ─► Dashboard ─► AI Coach (Camera)      │
│                        │                                │
│                   ┌────┴────┐                           │
│               Workouts   Progress                       │
│                                                         │
│  ┌─────────────────────────────────────┐                │
│  │  Browser-Side AI (MediaPipe Pose)   │                │
│  │  • Landmark detection (33 points)   │                │
│  │  • Angle calculation engine         │                │
│  │  • Exercise state machines          │                │
│  │  • Real-time form scoring           │                │
│  └─────────────────────────────────────┘                │
└───────────────────────┬─────────────────────────────────┘
                        │ REST API (Axios)
┌───────────────────────▼─────────────────────────────────┐
│                Backend (Node.js + Express)               │
│                                                         │
│  Routes ─► Controllers ─► Services ─► Models            │
│                                                         │
│  Middleware: JWT Auth │ Role Check │ Validation          │
└───────────────────────┬─────────────────────────────────┘
                        │ Mongoose ODM
┌───────────────────────▼─────────────────────────────────┐
│                   MongoDB (Atlas / Local)                │
│                                                         │
│  Collections: Users │ Workouts │ Recommendations        │
└─────────────────────────────────────────────────────────┘
```

---

## 📁 Project Structure

```
Hackathin/
├── frontend/                    # React + Vite + Tailwind
│   ├── src/
│   │   ├── components/
│   │   │   └── layout/
│   │   │       ├── Navbar.jsx
│   │   │       └── Footer.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx      # Global auth state
│   │   ├── pages/
│   │   │   ├── Landing.jsx          # Hero + features showcase
│   │   │   ├── Login.jsx            # User login
│   │   │   ├── Register.jsx         # User registration
│   │   │   ├── ForgotPassword.jsx   # Password recovery
│   │   │   ├── Dashboard.jsx        # Main dashboard
│   │   │   ├── AICoach.jsx          # 🤖 Camera + real-time AI
│   │   │   ├── Workouts.jsx         # Workout plans
│   │   │   ├── Progress.jsx         # Analytics & charts
│   │   │   ├── WorkoutHistory.jsx   # Session history
│   │   │   ├── Profile.jsx          # User profile
│   │   │   ├── CoachDashboard.jsx   # Coach-only view
│   │   │   ├── Research.jsx         # Research & impact
│   │   │   └── Privacy.jsx          # Privacy policy
│   │   ├── services/
│   │   │   ├── api.js               # Axios instance + interceptors
│   │   │   ├── authService.js       # Auth API calls
│   │   │   └── workoutService.js    # Workout/progress API calls
│   │   ├── utils/
│   │   │   └── constants.js         # Exercises, thresholds, config
│   │   ├── App.jsx                  # Router + protected routes
│   │   └── main.jsx                 # Entry point
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── backend/                     # Node.js + Express API
│   ├── config/
│   │   └── db.js                    # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js        # Register, Login, GetMe
│   │   ├── userController.js        # Profile CRUD, athlete listing
│   │   ├── workoutController.js     # Workout CRUD
│   │   └── progressController.js    # Stats, trends, analytics
│   ├── middleware/
│   │   ├── auth.js                  # JWT verification
│   │   └── roleCheck.js             # Role-based access control
│   ├── models/
│   │   ├── User.js                  # User schema + bcrypt hooks
│   │   ├── Workout.js               # Workout session schema
│   │   └── Recommendation.js        # Coach recommendations
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── workoutRoutes.js
│   │   ├── progressRoutes.js
│   │   └── analyticsRoutes.js
│   ├── server.js                    # Express app entry point
│   ├── .env.example
│   └── package.json
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **MongoDB** (local install or [MongoDB Atlas](https://www.mongodb.com/atlas) free tier)
- A modern browser with webcam access (Chrome/Edge recommended)

### 1. Clone the Repository

```bash
git clone https://github.com/ankitraj36/Hackathin.git
cd Hackathin
```

### 2. Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Configure environment variables
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
```

**`.env` configuration:**

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/fitguard-ai
JWT_SECRET=your-super-secret-key
JWT_EXPIRE=7d
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

> 💡 For **MongoDB Atlas**, replace `MONGODB_URI` with your connection string:
> `mongodb+srv://<user>:<password>@<cluster>.mongodb.net/fitguard-ai`

```bash
# Start the backend server
npm run dev
```

The backend will run on **http://localhost:5000**.

### 3. Setup Frontend

```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will run on **http://localhost:5173**.

---

## 🔌 API Endpoints

### Authentication
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `POST` | `/api/auth/register` | Register new user | ❌ |
| `POST` | `/api/auth/login` | Login | ❌ |
| `GET` | `/api/auth/me` | Get current user | ✅ |

### Users
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `GET` | `/api/users/profile` | Get profile | ✅ |
| `PUT` | `/api/users/profile` | Update profile | ✅ |
| `GET` | `/api/users/athletes` | List athletes (coach only) | ✅ 🏷️ |

### Workouts
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `POST` | `/api/workouts` | Save workout session | ✅ |
| `GET` | `/api/workouts` | List workouts (paginated) | ✅ |
| `GET` | `/api/workouts/:id` | Get workout by ID | ✅ |

### Progress & Analytics
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `GET` | `/api/progress` | Dashboard stats & trends | ✅ |
| `GET` | `/api/analytics` | Date-range analytics | ✅ |

---

## 🧠 How the AI Works

FitGuard AI uses **Google MediaPipe Pose Landmarker** running entirely in the browser:

1. **Pose Detection** — MediaPipe detects 33 body landmarks from the webcam feed in real-time
2. **Angle Calculation** — Joint angles are computed using trigonometry (e.g., knee angle for squats, elbow angle for push-ups)
3. **State Machine** — Each exercise has a finite state machine (e.g., `standing → descending → bottom → ascending → standing` = 1 rep)
4. **Form Analysis** — Angles are compared against configurable thresholds to detect issues (back lean, insufficient depth, elbow flare, hip sag)
5. **Scoring** — Form and safety scores are calculated based on the ratio of correct to incorrect reps and detected form issues

### Supported Exercises

| Exercise | Detection Method | Form Checks |
|----------|-----------------|-------------|
| 🏋️ Squat | Knee angle state machine | Back lean, depth, knee valgus |
| 💪 Push-up | Elbow angle state machine | Body alignment, elbow flare |
| 🧘 Plank | Hip alignment (isometric) | Hip sag, hip pike, alignment |
| 🤸 Jumping Jack | Arm + leg spread detection | Arm height, leg spread |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, Vite 8, Tailwind CSS 4 |
| **UI/UX** | Framer Motion, Lucide Icons, Recharts |
| **AI/CV** | Google MediaPipe Tasks Vision |
| **Backend** | Node.js, Express 5 |
| **Database** | MongoDB with Mongoose ODM |
| **Auth** | JWT, bcryptjs |
| **Validation** | express-validator |
| **HTTP Client** | Axios |

---

## 🔒 Privacy & Safety

- **All AI processing happens in the browser** — no video or images are sent to any server
- Camera access requires explicit user permission
- JWT tokens are stored in localStorage with automatic cleanup on expiry
- Passwords are hashed with bcrypt (12 rounds) and never stored in plain text
- The app includes a clear AI disclaimer: this is **not a medical device**

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  Made with ❤️ for safer, smarter fitness
</p>
