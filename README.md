# Class Schedule Organizer with Academic Bot (MERN)
Minimal, complete MERN sample project with:
- Node + Express backend with Mongoose (MongoDB)
- React frontend (Vite)
- Simple rule-based Academic Bot (no OpenAI)
- Time conflict detection on add class
- Basic auth (JWT) for demo (no production readiness)

## Quick setup (development)
1. Install Node.js (v16+) and npm.
2. Install MongoDB locally or create a free cluster on MongoDB Atlas.
3. In one terminal, start backend:
   ```
   cd backend
   npm install
   # create .env based on .env.example
   npm run dev
   ```
4. In another terminal, start frontend:
   ```
   cd frontend
   npm install
   npm run dev
   ```
5. Open the frontend URL shown by Vite (usually http://localhost:5173).

## What you got
- `backend/` — Express server, models, routes, controllers.
- `frontend/` — React app (Vite), components, simple UI, chatbot.

## Notes
- This is intended as a learning/demo project. Do NOT use as-is in production.
- The Academic Bot is rule-based: it can suggest free slots and respond to simple queries.
