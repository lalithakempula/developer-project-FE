# React Task Manager Dashboard

## Project Overview

This is a responsive React Task Manager Dashboard built for the frontend pre-work assignment. It includes fake authentication, protected routes, Zod validation, task persistence with localStorage, search, filtering, and dynamic dashboard statistics.

## Features Implemented

- Login and logout using localStorage
- Protected routes for dashboard, tasks, and add-task pages
- Add tasks with title and priority
- Zod validation for empty, duplicate, minimum length, and maximum length task titles
- Mark tasks as completed or pending
- Delete tasks
- Search tasks by title
- Filter all, completed, and pending tasks
- Dynamic total, completed, and pending stats
- localStorage task persistence
- Responsive design matching the given reference UI
- Bonus dark mode toggle

## Routes

- `/login`
- `/dashboard`
- `/tasks`
- `/add-task`

## Setup Instructions

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal.

## Folder Structure

```text
src/
  components/
    DashboardStats.jsx
    EmptyState.jsx
    FilterDropdown.jsx
    Header.jsx
    ProtectedRoute.jsx
    SearchBar.jsx
    TaskCard.jsx
    TaskForm.jsx
    TaskList.jsx
  pages/
    AddTask.jsx
    Dashboard.jsx
    Login.jsx
    Tasks.jsx
  utils/
    tasks.js
    validation.js
  App.jsx
  main.jsx
  styles.css
```
