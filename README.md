<<<<<<< HEAD
# SpeakUp: Voice Mock Interview (Frontend Demo)

A basic web app for practising interview answers aloud. It reads each question, captures your spoken or typed answer, and lists your answers at the end.

This is a partial submission for the Full Stack Developer assignment. Only the frontend is built. Answers are not evaluated or scored.
=======
# SpeakUp: Voice Mock Interview

A basic web app for practising interview answers aloud. It reads each question, captures your spoken or typed answer, and lists your answers at the end.

This is a partial submission for the Full Stack Developer assignment. The frontend and account sign-in are built. Interview data is still stored in the browser. Answers are not evaluated or scored.
>>>>>>> be721ed (Add mock interview frontend)

## Features
- Choose one or more topics: React, Node.js, DSA, System Design, SQL
- Choose 3 or 5 questions (one topic has only 3)
- See a short summary before starting
- Hear each question read aloud, and repeat it
- Answer by voice or by typing, and edit the text before submitting
- Submit, skip or end the interview
- Ready, Listening and Speaking states
- Progress is kept after a page refresh

## Tech stack
| Part | Choice |
|---|---|
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Text to speech | Browser `speechSynthesis` |
| Speech to text | Browser `SpeechRecognition` |
| Storage | Browser `localStorage` |

Browser speech APIs need no keys or server. Their support and accuracy differ between browsers, and some send audio to an online service.

## Setup
Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000, preferably in Chrome, and allow the microphone.

Production build:

```bash
npm run build
npm start
```

<<<<<<< HEAD
No environment variables or API keys are needed.
=======
### Database
Accounts need a Postgres database (for example, Neon). Copy `.env.example` to `.env.local`, set `DATABASE_URL`, then run `npm run db:setup` once. On Vercel, add `DATABASE_URL` in the project settings.
>>>>>>> be721ed (Add mock interview frontend)

## Architecture
```
app/
  page.tsx                          Setup screen
  interview/[sessionId]/page.tsx    Interview screen
  report/[sessionId]/page.tsx       Answer list
components/                         SetupForm, Interview, Report
hooks/useSpeech.ts                  Text to speech
hooks/useRecorder.ts                Speech to text
lib/providers/questions.ts          Mock question provider
lib/session.ts                      Save and load sessions
```

Flow: setup creates a session in the browser, the interview saves each answer to it, and the report reads it back.

## Question source
Questions come from a small sample set in `lib/providers/questions.ts`. The app is not connected to MargdarshakAI.

## API routes and database
<<<<<<< HEAD
None. There is no backend or database. Each session is stored in the browser as:
=======
| Method | Route | Does |
|---|---|---|
| POST | `/api/auth/signup` | Create an account and sign in |
| POST | `/api/auth/login` | Sign in |
| POST | `/api/auth/logout` | Sign out |

Tables: `users` and `auth_sessions` (see `lib/db/schema.sql`). Passwords are hashed with scrypt, and only a hash of each session token is stored.

Each interview session is still stored in the browser as:
>>>>>>> be721ed (Add mock interview frontend)

```ts
{ id: string; questions: string[]; answers: string[] }
```

## Error handling
- Voice input not supported: a message asks you to type.
- Microphone error: a message asks you to allow access or type.
- Browser storage blocked or full: a message is shown.
- Unknown session link: "Session not found" with a way to start again.

## Testing
- `npm run build` passed, including the TypeScript check.
- `/`, `/interview/:id` and `/report/:id` returned HTTP 200 on a local server.
- Voice features, the full interview flow and the error cases were not tested.
- There are no automated tests.

## Known limitations
- No AI evaluation, scores, strengths or improvement areas
<<<<<<< HEAD
- No backend APIs or database
- No difficulty setting or target role
- No login; answers stay in one browser on one device

## Possible improvements
1. Server routes for sessions and answers, with a Postgres database
=======
- Interview answers are not saved in the database
- No password reset, email verification or sign-in rate limit
- No difficulty setting or target role
- Answers stay in one browser and are not separated by account

## Possible improvements
1. Server routes to save sessions and answers in Postgres
>>>>>>> be721ed (Add mock interview frontend)
2. Server-side speech to text
3. LLM evaluation with a structured report
4. Difficulty and role settings, and more questions
5. Automated and manual testing, including failure cases

## Assumptions
Only sample data is used. Do not enter personal or sensitive information.
