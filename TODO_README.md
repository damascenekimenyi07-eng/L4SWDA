# 📝 Todo List Application

A simple, elegant todo list app with local storage functionality. Built with React and Vite.

## Features
- ✅ Add, complete, and delete tasks
- 💾 Automatic local storage persistence
- 🎨 Beautiful gradient UI
- 📊 Filter tasks (All, Active, Completed)
- 📱 Fully responsive design
- ⚡ Lightning-fast performance

## Tech Stack
- React 18
- Vite
- CSS3 with Gradient Themes
- Browser Local Storage API

## Quick Start

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```
Then open http://localhost:5173

### Build
```bash
npm run build
```

## How to Use
1. Type a task in the input field
2. Press Enter or click "Add" button
3. Check the checkbox to mark as complete
4. Click ✕ to delete a task
5. Use filters to view different task states
6. Tasks are automatically saved to local storage!

## Storage
- Tasks are saved to `localStorage` with key `todos`
- Data persists across browser sessions
- Clear browser cache to reset all tasks

## File Structure
```
src/
├── TodoApp.jsx      # Main component
├── TodoApp.css      # Styling
├── main.jsx         # Entry point
└── index.css        # Global styles
```

---
Made with 💜 for productivity!
