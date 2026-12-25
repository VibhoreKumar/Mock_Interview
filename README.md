# SpeakUp Mock Interview (frontend only)

Next.js (App Router), TypeScript and Tailwind CSS.

## Run
    npm install
    npm run dev

## Routes
- `/` setup
- `/interview/[sessionId]` interview
- `/report/[sessionId]` answers

## Not included
Backend APIs, database, AI evaluation, scores and difficulty setting.
Speech uses the browser's speech APIs (try Chrome). Sessions are stored in this browser only.
No environment variables are needed.
