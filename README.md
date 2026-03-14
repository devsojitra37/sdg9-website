# SDG 9 Initiative Website

A modern, full-stack web application designed to promote and explain **Sustainable Development Goal 9: Industry, Innovation, and Infrastructure**. Built with React, Tailwind CSS, Express, and MongoDB.

## Features
- **Frontend**: React, Vite, React Router, Framer Motion for smooth animations, Tailwind CSS for styling.
- **Backend**: Node.js, Express, Mongoose handling REST API endpoints.
- **Database**: MongoDB for storing contact messages and blog posts.
- **Design System**: Sustainable, futuristic aesthetic relying on Blue, Gray, and White color tones, with fully responsive mobile-first architecture and dark mode support.

## Project Structure
```text
sdg9-website/
├── frontend/        # React + Vite Application
│   ├── src/         # UI Components and Pages
│   └── package.json # Frontend Dependencies
└── backend/         # Node.js + Express API
    ├── controllers/ # API logic
    ├── models/      # Mongoose Schema
    ├── routes/      # Express Routes
    ├── server.js    # Entry file
    └── package.json # Backend Dependencies
```

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB installed locally OR a MongoDB Atlas connection string.

### Setting up the Backend
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Update `.env` file if necessary:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/sdg9
   ```
4. Start the backend development server:
   ```bash
   node server.js
   ```

### Setting up the Frontend
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the Vite development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:5173`.

## Deployment Recommendations
- **Frontend**: Deploy standard build via Vercel or Netlify.
- **Backend**: Deploy on Render or Heroku. Make sure to define `MONGO_URI` environment variable on the server.
- **Database**: MongoDB Atlas for cloud database hosting.
