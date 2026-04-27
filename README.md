#  Real-Time Task Board

A premium, real-time Task Management App - built with the MERN stack (Next.js 14, Node.js, Express, MongoDB) and Socket.io.

## Features
- **Real-Time Sync**: All mutations (create, update, delete) are broadcasted via Socket.io and update the UI instantly across all clients.
## Tech Stack
- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS, shadcn/ui (Base UI)
- **Backend**: Node.js, Express, MongoDB (Mongoose), Socket.io, TypeScript
- **State Management**: React Hooks + Socket.io for real-time state sync
- **Validation**: Zod

## Getting Started

### Backend
1. `cd backend`
2. `npm install`
3. Create `.env` file (see `.env.example`)
4. `npm run dev`

### Frontend
1. `cd frontend`
2. `npm install`
3. Create `.env.local`
4. `npm run dev`

## Deployment
- **Backend**: Deploy to Render. Set `MONGO_URI`, `PORT`, `CLIENT_ORIGIN` in environment variables.
- **Frontend**: Deploy to Vercel. Set `NEXT_PUBLIC_API_URL` to your Render backend URL.
- **MongoDB**: Use MongoDB Atlas and whitelist Render IPs.
