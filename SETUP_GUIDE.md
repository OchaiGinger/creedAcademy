# Code Fusion Academy Plus - Setup Guide

## Getting Started with the Tech Quiz & AI Recommendations

### Prerequisites
- Node.js 18+ installed
- Groq API key (from https://console.groq.com)
- Convex account (optional, but recommended for data persistence)

---

## Step 1: Install Dependencies

```bash
npm install
```

---

## Step 2: Configure Environment Variables

Create a `.env.local` file in the project root with:

```
GROQ_API_KEY=your_groq_api_key_here
```

**Optional (for Convex dev):**
```
VITE_CONVEX_URL=http://localhost:3210
```

---

## Step 3: Start Convex Dev Server

Open a PowerShell terminal and run:

```powershell
npx convex dev
```

This will:
- Start the Convex dev server at `http://localhost:3210`
- Generate TypeScript types in `convex/_generated/`
- Create a local SQLite database

**Important:** Keep this terminal running while you develop.

---

## Step 4: Start the AI Gateway

Open another PowerShell terminal in the project root:

```powershell
npm run ai:gateway
```

This will start the AI gateway at `http://localhost:8787`

**Gateway endpoints:**
- `POST /generate-questions` — Generate quiz questions using Groq
- `POST /analyze` — Analyze quiz answers
- `POST /recommend` — Recommend courses based on analysis

---

## Step 5: Seed the Database with Courses

Open another PowerShell terminal in the project root:

```powershell
npm run dev
```

This starts the Vite dev server at `http://localhost:8080`

Then navigate to:
```
http://localhost:8080/seed-courses
```

Click the **"Seed Courses"** button to populate the database with example courses.

You should see:
```
Seed complete.
```

---

## Step 6: Test the Quiz Flow

1. Navigate to `http://localhost:8080/tech-quiz`
2. Click **"Start Quiz"**
3. Answer all questions (auto-advances after selecting an option)
4. Enter your first name and email
5. Click **"View Result"**
6. Wait for AI analysis and recommendations to appear

---

## Step 7: Verify Data in Convex

Open the Convex Dashboard:

```powershell
npx convex dashboard
```

Or visit: `http://localhost:3210`

You should see:
- **Courses table:** 5 seeded courses
- **Users table:** Your user record with email, name, and recommended course names
- **Any other data** from the quiz attempt

---

## Troubleshooting

### "Convex client initialization failed"
- Make sure `npx convex dev` is running in a separate terminal
- Check that `.env.local` has `VITE_CONVEX_URL` set correctly

### "Failed to fetch questions from AI gateway"
- Verify the gateway is running: `npm run ai:gateway`
- Check that `GROQ_API_KEY` is set in `.env.local`
- Look at gateway logs for Groq model errors

### "POST http://localhost:8787/generate-questions 500"
- Check the gateway terminal for error messages
- Verify your Groq API key is valid and has credits
- The gateway will return fallback questions if the LLM fails

### "Seed Courses page shows 'Convex API not available'"
- Run `npx convex dev` in a separate terminal
- Restart the dev server after running Convex dev

---

## Architecture Overview

```
Frontend (Vite React)
  ↓
AI Gateway (Express.js)
  ↓ (HTTP calls)
Groq LLM API (for questions, analysis, recommendations)

Frontend (Vite React)
  ↓ (Direct HTTP calls)
Convex Backend
  ↓
SQLite Database (local dev)
```

### Key Pages

- `/tech-quiz` — Main quiz interface
- `/seed-courses` — Seed database with example courses
- `/courses` — Browse available courses
- `/debug` — Debug utilities (if available)

### Convex Functions

**Users (convex/users.ts):**
- `createOrUpdateUser` — Create/update user profile
- `saveQuizResult` — Save quiz results with recommendations
- `seedCourses` — Populate database with example courses

**Quizzes (convex/quizzes.ts):**
- `saveQuizAttempt` — Save quiz attempt data
- `getAllCourses` — Fetch all courses
- `saveRecommendations` — Save AI recommendations

---

## Development Workflow

1. **Terminal 1:** `npx convex dev` (Convex backend)
2. **Terminal 2:** `npm run ai:gateway` (AI gateway)
3. **Terminal 3:** `npm run dev` (Frontend)

All three should run simultaneously for the full feature set.

---

## Next Steps

- Customize the default courses in `convex/users.ts` → `seedCourses` mutation
- Adjust AI prompts in `api-gateway/index.js` for different questions
- Add more quiz pages or integrate with existing course platform
- Deploy to Convex hosting and a production LLM provider (Groq, OpenAI, etc.)

---

## Support

For issues or questions:
1. Check gateway logs: Look at terminal running `npm run ai:gateway`
2. Check Convex logs: Visit `http://localhost:3210`
3. Check browser console: Open DevTools (F12) and check Console tab
4. Review `.env.local` configuration
