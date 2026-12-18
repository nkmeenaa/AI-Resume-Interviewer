# AI Resume Interviewer

PrepVeda is an AI-powered interview preparation platform. Candidates can create an account, upload and analyze a PDF resume, generate a tailored mock interview, receive AI feedback, and track their preparation.

## Features

- Email and password registration and login with JWT authentication and bcrypt password hashing
- PDF resume uploads with extracted text and Gemini-powered ATS, skill, and optional job-description matching analysis
- Configurable mock interviews generated from a completed resume analysis
- Saved answers and AI-generated interview reports with per-question and overall feedback
- Interview history, dashboard statistics, and profile management
- Centralized API error handling, request validation, CORS configuration, security headers, and request logging

## Architecture

The application has a React/Vite client and an Express API backed by MongoDB. The client calls API service functions; the backend routes apply middleware and pass requests to controllers. Controllers translate HTTP requests and responses, services implement use-case/business logic, repositories perform database operations through Mongoose models, and AI services integrate with Gemini.

```text
Browser
  React pages/components
    -> client/src/services/*
      -> shared Axios client (base URL + JWT)
        -> Express app and /api routes
          -> middleware (auth, validation, upload)
            -> controllers (HTTP in/out)
              -> feature services (workflows/business rules)
                -> repositories -> Mongoose models -> MongoDB
                -> AI services -> Gemini

Resume PDF files are stored on the API server's local filesystem
under uploads/resumes; MongoDB stores their metadata and analysis.
```

### Client

- `client/src/main.jsx` mounts the app inside `BrowserRouter` and `AuthProvider`.
- `client/src/App.jsx` maps URLs to pages. `ProtectedRoute` gates dashboard, resume, interview, report, history, and profile pages; `PublicRoute` handles login and registration pages.
- `client/src/context/AuthContext.jsx` restores the JWT and user from local storage, fetches the profile on startup, and clears the session after an unauthorized response.
- `client/src/services/api.js` is the shared Axios client. It uses `VITE_API_URL` (defaults to `http://localhost:8000/api`), adds a stored bearer token, and dispatches an auth event for 401 responses outside login/registration.
- Feature API modules (`authService`, `resumeService`, `interviewService`, `reportService`, `dashboardService`, and `profileService`) call that shared client. Pages and feature components use these functions to load and mutate data; reusable visual components live under `client/src/components`.

The page flow is: landing → register/login → dashboard → resume library and analysis → interview setup/instructions/session → report and history. The profile page provides account details and password management.

### Backend request lifecycle

`server/src/server.js` loads environment variables, connects to MongoDB, and starts the HTTP server (port `8000` by default). `server/src/app.js` configures CORS, Helmet security headers, Morgan request logging, JSON parsing, the root and health endpoints, feature routers, and the final error middleware.

For a feature request, the route in `server/src/routes/` selects middleware and a controller in `server/src/controllers/`. Protected routes use `authMiddleware.protect`, which verifies the JWT, loads the current user, and sets `req.user`. Validators and upload middleware reject invalid input before the controller runs. Controllers call feature services and return JSON responses. Services enforce ownership and workflow rules, call repositories for persistence and AI services when needed, and return domain data. Repositories query or update the Mongoose models in `server/src/models/`. Errors are passed through `asyncHandler` to `errorMiddleware`, which formats the API error response.

### Feature workflows

#### Authentication

1. The client sends registration or login credentials through `authService`.
2. `/api/auth/register` and `/api/auth/login` validate the request body with Joi, then `authController` calls `authService`.
3. The auth service normalizes the email/username, checks for existing accounts through `userRepository`, hashes new passwords with bcrypt, or compares a login password with the stored hash.
4. On success, the service issues a JWT. The controller returns the token and user data; the client stores them in local storage and updates `AuthContext`.
5. Protected requests include the JWT. `protect` verifies it and loads the matching `User`. `/api/auth/profile` returns the authenticated user; the separate profile API also supplies account statistics and profile editing.

#### Resume upload and analysis

1. The resume page submits a PDF and optional job description as multipart form data to `POST /api/resume/upload`.
2. `protect` authenticates the user, and Multer accepts PDF uploads up to 5 MB and writes the file to `uploads/resumes`.
3. `resumeController` calls `resumeService.uploadResume`. The service records the resume as `analyzing` in MongoDB through `resumeRepository`.
4. `analyzeResume` extracts the PDF text with `pdf-parse`, then calls `resumeAI`. The AI service builds a general resume-review or job-description-matching prompt and asks the Gemini client for JSON.
5. If the document is not a resume, text cannot be extracted, or AI processing fails, the upload workflow removes the saved file and resume record before returning the error. On success, extracted text and analysis are saved and the status becomes `completed`.
6. The resume library/detail pages retrieve a user's resumes or one resume. Resume access is scoped to its owner. A resume with interview history cannot be deleted; otherwise, both its local PDF and database record are deleted.

Analysis includes resume and ATS scores, a job-match score when a job description was supplied, summary, strengths, detected/missing skills, and prioritized suggestions.

#### Mock interview and report

1. The candidate selects an analyzed resume and interview settings (company, role, difficulty, experience, focus, and interviewer personality). `POST /api/interview/create/:resumeId` reaches `createInterview`.
2. The service verifies resume ownership and completion, then calls `interviewAI` with the extracted resume text, settings, and saved job description. Gemini returns tailored questions, which are validated and saved in an `Interview` document. A matching unfinished interview may be reused.
3. The client starts the interview through `PATCH /api/interview/start/:interviewId`, loads it with `GET /api/interview/:interviewId`, and saves answers with `POST /api/interview/:interviewId/answer`. Answer writes are owner-scoped and update the interview status and start time.
4. When all questions have answers, `POST /api/interview/evaluate/:interviewId` calls `evaluateInterview`. The service marks the interview as evaluating, sends questions and answers plus interview context to `evaluationAI`, normalizes scores and feedback, stores the report, completion time, duration, and completed status. If evaluation fails, the interview is marked failed; completed reports are returned without re-evaluating.
5. The report page reads the saved interview/report. History lists the current user's interviews; an interview can be deleted by its owner.

Reports contain an overall score, category scores, question-level scores/feedback/improvement suggestions/ideal answers, strengths, weaknesses, recommendations, study topics, and a hiring decision.

#### Dashboard and profile

- `GET /api/dashboard` loads the authenticated user's resumes and interviews through their repositories. The dashboard service calculates resume/interview counts, completed interview count, average and best completed-interview scores, latest resume score, recent completed interviews, and performance history.
- `GET /api/profile` returns profile details and account statistics. `PATCH /api/profile` validates and updates name/email, and `PATCH /api/profile/password` verifies the current password and saves a bcrypt hash of the new password.

### API routes

All routes are prefixed with `/api`. Routes marked **Protected** require `Authorization: Bearer <token>`.

| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| `GET` | `/health` | Public | Health check |
| `POST` | `/auth/register` | Public | Register and return a JWT |
| `POST` | `/auth/login` | Public | Authenticate and return a JWT |
| `GET` | `/auth/profile` | Protected | Return the authenticated user |
| `POST` | `/resume/upload` | Protected | Upload and analyze a PDF resume |
| `GET` | `/resume/my-resumes` | Protected | List the user's resumes |
| `GET` | `/resume/:resumeId` | Protected | Get an owned resume |
| `DELETE` | `/resume/:resumeId` | Protected | Delete an owned resume without interview history |
| `POST` | `/interview/create/:resumeId` | Protected | Generate or reuse an interview |
| `GET` | `/interview/history` | Protected | List the user's interviews |
| `GET` | `/interview/:interviewId` | Protected | Get an owned interview and report data |
| `POST` | `/interview/:interviewId/answer` | Protected | Save an answer for a question |
| `PATCH` | `/interview/start/:interviewId` | Protected | Mark an interview as started |
| `POST` | `/interview/evaluate/:interviewId` | Protected | Evaluate answers and save the report |
| `DELETE` | `/interview/:interviewId` | Protected | Delete an owned interview |
| `GET` | `/dashboard` | Protected | Get dashboard statistics and history |
| `GET` | `/profile` | Protected | Get profile and account statistics |
| `PATCH` | `/profile` | Protected | Update profile details |
| `PATCH` | `/profile/password` | Protected | Change password |

Successful endpoints generally return `{ success: true, data: ... }` (some also include `message`, `token`, or `user`). Errors are formatted by the error middleware as `{ success: false, status, message }`.

### Data models

- **User** — name, username, email, password hash, profile picture, role, verification flag, and last login. Password is excluded from normal model queries.
- **Resume** — owning user, uploaded file metadata/path, optional job description, extracted text, analysis results, and analysis status.
- **Interview** — owning user and resume, interview configuration, questions and answers, workflow status/timestamps/duration, overall score, and the generated report.

Repositories (`userRepository`, `resumeRepository`, and `interviewRepository`) encapsulate Mongoose queries. Services use these repositories rather than building database queries in HTTP controllers.

## Project structure

```text
.
├── client/
│   └── src/
│       ├── components/       # Shared UI and feature components
│       ├── context/          # Authentication provider/state
│       ├── hooks/            # Auth, Axios, and theme hooks
│       ├── pages/            # Route-level screens
│       ├── routes/           # Protected/public route guards
│       ├── services/         # Axios API and feature request modules
│       └── utils/            # Constants, formatting, validation helpers
└── server/
    └── src/
        ├── ai/               # Shared Gemini client and prompts
        ├── config/           # MongoDB connection
        ├── controllers/      # HTTP handlers
        ├── errors/           # Application error type
        ├── middlewares/      # Auth, validation, upload, error handling
        ├── models/           # Mongoose schemas/models
        ├── repositories/     # MongoDB data access
        ├── routes/           # API route declarations
        ├── services/         # Feature workflows and AI adapters
        ├── utils/            # Response, token, PDF, async helpers
        └── validators/       # Authentication request schemas
```

## Tech stack

**Frontend:** React, Vite, React Router, Tailwind CSS, Axios, Recharts, Framer Motion

**Backend:** Node.js 22, Express, Mongoose, MongoDB, JWT, bcryptjs, Joi, Multer, `pdf-parse`

**AI:** Google Gemini

## Getting started

### Prerequisites

- Node.js 22
- MongoDB, local or hosted through MongoDB Atlas
- Google Gemini API key

### Install dependencies

```bash
cd server
npm install

cd ../client
npm install
```

### Configure environment

Create `server/.env` using `server/.env.example` as a reference:

```env
PORT=8000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/ai-interview-platform
JWT_SECRET=replace-with-a-long-random-secret
GEMINI_API_KEY=your-gemini-api-key
CLIENT_URL=http://localhost:5173
```

For local development, set `VITE_API_URL=http://localhost:8000/api` in `client/.env` (or use the same value as the client's default).

### Run the application

Start the backend:

```bash
cd server
npm run dev
```

The API is available at `http://localhost:8000` by default. In another terminal, start the frontend:

```bash
cd client
npm run dev
```

Open the Vite URL shown in the terminal, normally `http://localhost:5173`.
