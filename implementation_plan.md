# AI Fitness & Sports Safety Coach — Implementation Plan

## Problem Statement

College students, beginners, and amateur athletes often exercise without professional guidance, leading to poor form, injuries, and ineffective workouts. This application uses **AI-powered computer vision** to provide real-time exercise analysis, form correction, and safety monitoring — democratizing access to quality fitness coaching.

---

## System Architecture

```mermaid
graph TB
    subgraph "Frontend — React + Vite + Tailwind"
        LP[Landing Page]
        AUTH[Auth Pages]
        DASH[Dashboard]
        AIC[AI Coach — Camera]
        WO[Workout System]
        PROG[Progress/Analytics]
        COACH[Coach Dashboard]
        RES[Research/Impact]
        PRIV[Privacy & AI]
    end

    subgraph "Backend — Node.js + Express"
        API[REST API Server]
        AUTHMW[Auth Middleware — JWT]
        ROUTES[Route Handlers]
        CTRL[Controllers]
        SVC[Services]
        MODELS[Mongoose Models]
    end

    subgraph "AI Service — Python"
        FLASK[Flask API Server]
        MP[MediaPipe Pose]
        OCV[OpenCV]
        EX_DET[Exercise Detectors]
        SAFETY[Safety Analyzer]
    end

    subgraph "Database — MongoDB Atlas"
        USERS[(Users)]
        WORKOUTS[(Workouts)]
        SESSIONS[(Sessions)]
    end

    LP --> AUTH --> DASH
    DASH --> AIC
    DASH --> WO
    DASH --> PROG
    AIC -->|WebSocket / REST| API
    AIC -->|Browser-side MediaPipe| MP
    WO --> API
    PROG --> API
    COACH --> API
    API --> AUTHMW --> ROUTES --> CTRL --> SVC --> MODELS --> USERS
    MODELS --> WORKOUTS
    MODELS --> SESSIONS
    FLASK --> MP
    FLASK --> OCV
    FLASK --> EX_DET
    FLASK --> SAFETY
```

### Key Architecture Decisions

| Decision | Choice | Rationale |
|---|---|---|
| **Pose Detection** | **Browser-side MediaPipe JS** (primary) + Python fallback | Lower latency, no video upload, better privacy. The Python service serves as a fallback/testing harness. |
| **AI Processing** | Client-side in browser | Camera frames never leave the user's device — critical for privacy |
| **Auth** | JWT + bcrypt | Standard, stateless, hackathon-appropriate |
| **Database** | MongoDB + Mongoose | Flexible schema for workout data, easy Atlas deployment |
| **Charts** | Recharts | React-native, lightweight, well-documented |
| **Styling** | Tailwind CSS | User-requested, rapid prototyping |
| **State Management** | React Context + hooks | Sufficient for this scale, no Redux overhead |

---

## Development Phases

### Phase 1 — Foundation (Frontend Shell + Landing Page)
- Vite + React + Tailwind project setup
- Design system (colors, typography, animations)
- Landing page with all sections
- Responsive layout system
- Router setup for all pages

### Phase 2 — Authentication System
- Backend: User model, auth routes, JWT middleware
- Frontend: Register, Login, Forgot Password, Profile pages
- Protected route wrapper
- Role-based access (USER / COACH / ADMIN)

### Phase 3 — Dashboard + Workout System
- Dashboard page with stats cards, charts, recommendations
- Workout creation, selection, timer, pause/resume
- Workout history storage in MongoDB
- Session management

### Phase 4 — AI Exercise Coach (Core Feature)
- MediaPipe Pose integration in browser
- Squat detection with angle calculations
- Push-up detection
- Plank detection (duration-based)
- Rep counting engine
- Form scoring algorithm
- Real-time feedback overlay
- Configurable thresholds

### Phase 5 — Safety System
- Safety score calculator
- Risk detection rules
- Warm-up / cool-down / hydration reminders
- Rest timer
- Non-medical disclaimers

### Phase 6 — Progress & Analytics
- Weekly/monthly workout charts
- Form score trends
- Exercise distribution pie chart
- Personal bests
- Recharts integration

### Phase 7 — Coach Dashboard
- Coach role registration/assignment
- Athlete list view
- Individual athlete analysis
- Recommendation system

### Phase 8 — Research, Privacy, Documentation
- Research & Impact section with demo survey data
- Privacy & Responsible AI page
- Full documentation suite
- Testing procedures

### Phase 9 — Python AI Service (Fallback/Testing)
- Flask API with MediaPipe Pose
- Exercise detection modules
- Testing harness for accuracy metrics

### Phase 10 — Polish & Deployment
- UI polish, animations, responsive fixes
- README, .env.example, deployment guides
- Final integration testing

---

## Project Structure

```
/Users/ankitraj/Documents/sih/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── common/          # Button, Card, Modal, Input, etc.
│   │   │   ├── layout/          # Navbar, Sidebar, Footer, Layout
│   │   │   ├── dashboard/       # Stats cards, charts, recommendations
│   │   │   ├── ai-coach/        # Camera, PoseOverlay, FeedbackPanel
│   │   │   ├── workout/         # WorkoutCard, Timer, ExerciseSelector
│   │   │   ├── analytics/       # Charts, ProgressCards
│   │   │   ├── coach/           # AthleteList, AthleteDetail
│   │   │   └── research/        # SurveyDashboard, ImpactMetrics
│   │   ├── pages/
│   │   │   ├── Landing.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── ForgotPassword.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── AICoach.jsx
│   │   │   ├── Workouts.jsx
│   │   │   ├── Progress.jsx
│   │   │   ├── History.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── CoachDashboard.jsx
│   │   │   ├── Research.jsx
│   │   │   └── Privacy.jsx
│   │   ├── hooks/
│   │   │   ├── useAuth.js
│   │   │   ├── useCamera.js
│   │   │   ├── usePoseDetection.js
│   │   │   ├── useExerciseDetection.js
│   │   │   ├── useWorkout.js
│   │   │   └── useTimer.js
│   │   ├── services/
│   │   │   ├── api.js            # Axios instance
│   │   │   ├── authService.js
│   │   │   ├── workoutService.js
│   │   │   ├── analyticsService.js
│   │   │   └── coachService.js
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── WorkoutContext.jsx
│   │   ├── utils/
│   │   │   ├── angleCalculations.js
│   │   │   ├── exerciseDetectors.js
│   │   │   ├── safetyAnalyzer.js
│   │   │   ├── formScoring.js
│   │   │   └── constants.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── roleCheck.js
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Workout.js
│   │   └── Recommendation.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── workoutController.js
│   │   ├── analyticsController.js
│   │   └── coachController.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── users.js
│   │   ├── workouts.js
│   │   ├── analytics.js
│   │   └── coach.js
│   ├── services/
│   │   └── analyticsService.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── ai/
│   ├── pose_detection/
│   │   └── detector.py
│   ├── exercises/
│   │   ├── squat.py
│   │   ├── pushup.py
│   │   └── plank.py
│   ├── utils/
│   │   ├── angle_calculator.py
│   │   └── safety_analyzer.py
│   ├── app.py                    # Flask API
│   ├── requirements.txt
│   └── test_accuracy.py
│
├── docs/
│   ├── problem-statement.md
│   ├── research.md
│   ├── architecture.md
│   ├── responsible-ai.md
│   ├── testing.md
│   └── deployment.md
│
├── README.md
└── .gitignore
```

---

## Proposed Changes

### Phase 1 — Frontend Foundation

#### [NEW] [`package.json`](file:///Users/ankitraj/Documents/sih/frontend/package.json)
Vite + React project with dependencies: `react-router-dom`, `axios`, `recharts`, `@mediapipe/tasks-vision`, `lucide-react`, `framer-motion`.

#### [NEW] [`vite.config.js`](file:///Users/ankitraj/Documents/sih/frontend/vite.config.js)
Vite config with React plugin, proxy to backend on `:5000`.

#### [NEW] [`tailwind.config.js`](file:///Users/ankitraj/Documents/sih/frontend/tailwind.config.js)
Custom theme: sport-focused color palette (electric blue, emerald green, coral accents), Inter font, custom animations.

#### [NEW] [`index.css`](file:///Users/ankitraj/Documents/sih/frontend/src/index.css)
Tailwind directives + custom CSS for glassmorphism, gradients, animations.

#### [NEW] [`App.jsx`](file:///Users/ankitraj/Documents/sih/frontend/src/App.jsx)
React Router with all 12+ routes, auth context provider, protected route wrapper.

#### [NEW] [`Landing.jsx`](file:///Users/ankitraj/Documents/sih/frontend/src/pages/Landing.jsx)
Full landing page: Hero, Problem, Solution, How It Works, AI Features, Safety, Analytics, Impact, Responsible AI, FAQ, Footer.

#### [NEW] Common components
`Navbar.jsx`, `Footer.jsx`, `Button.jsx`, `Card.jsx`, `Input.jsx`, `Modal.jsx`

---

### Phase 2 — Authentication

#### [NEW] Backend auth files
`User.js` model, `authController.js`, `auth.js` routes, JWT middleware, bcrypt hashing.

#### [NEW] Frontend auth pages
`Login.jsx`, `Register.jsx`, `ForgotPassword.jsx`, `Profile.jsx`, `AuthContext.jsx`, `authService.js`.

---

### Phase 3 — Dashboard + Workouts

#### [NEW] [`Dashboard.jsx`](file:///Users/ankitraj/Documents/sih/frontend/src/pages/Dashboard.jsx)
Stats cards (form score, safety score, workout count), weekly progress chart, recent workouts, AI recommendations.

#### [NEW] [`Workouts.jsx`](file:///Users/ankitraj/Documents/sih/frontend/src/pages/Workouts.jsx)
Exercise selector, sets/reps config, timer, pause/resume, save to MongoDB.

#### [NEW] Backend workout files
`Workout.js` model, `workoutController.js`, `workouts.js` routes.

---

### Phase 4 — AI Exercise Coach (Core)

#### [NEW] [`AICoach.jsx`](file:///Users/ankitraj/Documents/sih/frontend/src/pages/AICoach.jsx)
Camera feed with MediaPipe Pose overlay, exercise selector, real-time stats panel, feedback messages.

#### [NEW] [`usePoseDetection.js`](file:///Users/ankitraj/Documents/sih/frontend/src/hooks/usePoseDetection.js)
MediaPipe PoseLandmarker integration, landmark extraction, canvas overlay rendering.

#### [NEW] [`exerciseDetectors.js`](file:///Users/ankitraj/Documents/sih/frontend/src/utils/exerciseDetectors.js)
Squat, push-up, plank detection logic with angle calculations, state machines, rep counting.

#### [NEW] [`angleCalculations.js`](file:///Users/ankitraj/Documents/sih/frontend/src/utils/angleCalculations.js)
3D angle calculation between body landmarks.

#### [NEW] [`formScoring.js`](file:///Users/ankitraj/Documents/sih/frontend/src/utils/formScoring.js)
Form quality scoring algorithm based on joint angles and body alignment.

#### [NEW] [`safetyAnalyzer.js`](file:///Users/ankitraj/Documents/sih/frontend/src/utils/safetyAnalyzer.js)
Safety risk detection, fatigue monitoring, rest recommendations.

---

### Phase 5–10 — Remaining Features

#### Analytics, Coach Dashboard, Research, Privacy pages
As described in the phases above.

#### Python AI Service
Flask API with MediaPipe Pose for server-side processing and accuracy testing.

#### Documentation
Full docs suite for hackathon presentation.

---

## Key Technical Details

### MediaPipe Integration (Browser-Side)

```
Camera Frame → MediaPipe PoseLandmarker → 33 Body Landmarks (x, y, z)
→ Joint Angle Calculation → Exercise State Machine → Rep Count + Form Score
```

- Uses `@mediapipe/tasks-vision` npm package
- Processes frames via `requestAnimationFrame` loop
- Draws skeleton overlay on canvas
- All processing happens locally — **no video upload**

### Squat Detection Algorithm

```
Standing → knee_angle > 160°
Descending → 90° < knee_angle < 160°
Bottom → knee_angle < 90°
Ascending → knee_angle increasing from bottom

Rep counted when: Bottom → Standing transition complete
Form checks: knee valgus, back angle, depth
```

### Form Scoring

```
Score = weighted average of:
  - Joint angle correctness (40%)
  - Body alignment (25%)
  - Movement symmetry (20%)
  - Movement tempo (15%)
```

### Safety Score

```
Score = 100 - penalties for:
  - Poor form streaks (-5 per streak)
  - No rest periods (-10)
  - Excessive reps without break (-15)
  - Rapid form deterioration (-20)
```

---

## Environment Variables

### Backend `.env.example`
```
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/fitness-coach
JWT_SECRET=your-jwt-secret-here
JWT_EXPIRE=7d
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

### Frontend `.env.example`
```
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=FitGuard AI
```

---

## Verification Plan

### Automated Tests
- `npm test` — Jest tests for backend API endpoints
- `npm run test:e2e` — Playwright/Cypress for frontend flows
- `python test_accuracy.py` — AI detection accuracy metrics

### Manual Verification
- Register → Login → Dashboard flow
- Camera permission → Pose detection → Rep counting
- Form feedback accuracy (visual inspection)
- Responsive design on mobile viewport
- MongoDB data persistence
- Coach dashboard role-based access

---

## Deployment

| Component | Platform | Command |
|---|---|---|
| Frontend | Vercel | `vercel --prod` |
| Backend | Render / Railway | Docker or Node buildpack |
| Database | MongoDB Atlas | Free tier M0 |
| AI Service | Render (if needed) | Python + Flask |

---

> [!IMPORTANT]
> **Browser-side MediaPipe** is the primary AI approach. The Python AI service is a **fallback/testing harness**, not required for the demo. This means the core AI features work without deploying a separate Python server.

> [!NOTE]
> All camera processing happens **in the browser**. No video frames are sent to any server. This is a key privacy feature for the hackathon presentation.

---

## Open Questions

> [!IMPORTANT]
> 1. **MongoDB Atlas connection**: Do you already have a MongoDB Atlas cluster, or should I include instructions for creating one?
> 2. **Deployment target**: Should I prioritize local development setup, or also include full Vercel/Render deployment configs?
> 3. **Color scheme preference**: I'm planning an electric blue + emerald gradient theme with dark mode. Any specific colors or branding you prefer?
> 4. **Project name**: I'm using **"FitGuard AI"** as the app name. Want a different name?
