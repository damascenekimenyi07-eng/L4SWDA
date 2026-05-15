# 🎬 MovieFlix - Web Movie Application

A full-stack movie discovery web application built with React and Express.

## Features
- ✨ Browse movies with ratings and genres
- 🔍 Search movies by title
- 📱 Responsive grid layout
- 🎨 Modern dark theme UI
- ⚡ Fast and lightweight

## Tech Stack
- **Frontend**: React + CSS3
- **Backend**: Express.js + Node.js
- **Database**: In-memory (sample data)

## Setup & Run

### Prerequisites
- Node.js 16+
- npm

### Installation
```bash
# Install dependencies
npm install
npm --prefix frontend install
npm --prefix backend install

# Run both frontend and backend
npm run dev
```

### Access
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## API Endpoints

- `GET /api/movies` - Get all movies
- `GET /api/movies/:id` - Get movie by ID
- `GET /api/movies/search?q=query` - Search movies

## Folder Structure
```
L4SWDA/
├── frontend/          # React app
├── backend/           # Express server
├── package.json       # Root scripts
└── README.md
```

## Future Enhancements
- 📦 Add movie database
- 🎭 Movie details page
- ⭐ User ratings and reviews
- 💾 User authentication
- 📺 Video streaming integration

---
Made with ❤️ by MovieFlix Team
