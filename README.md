# Task Board Application

A fully functional Kanban board application built with React, Vite, and Context API.

## Setup

1.  **Install dependencies**:
    ```bash
    npm install
    ```
2.  **Run the application**:
    ```bash
    npm run dev
    ```

## Test

Run the automated test suite:
```bash
npm test
```

## Credentials

- **Email**: `intern@demo.com`
- **Password**: `intern123`

## Features

- **Authentication**: Static login flow with protected routes and "Remember me" functionality.
- **Task Management**: Create, Read, Update, Delete (CRUD) tasks.
- **Drag & Drop**: Smoothly move tasks between Todo, Doing, and Done columns using `@dnd-kit`.
- **Search, Filter, Sort**:
    - Real-time search by task title.
    - Filter by priority (Low, Medium, High).
    - Automatic sorting by due date.
- **Activity Log**: Tracks all board actions (Add, Move, Edit, Delete).
- **Reset Board**: Quickly clear all tasks and logs.
- **Persistence**: Data is saved to `localStorage` and persists across reloads.

## Technical Details

### State Management
Used **React Context + useReducer** for centralized and predictable state management. The `boardReducer` handles all logic for task manipulation and activity logging.

### Drag & Drop
Implemented using **@dnd-kit/core** for a modern, accessible, and lightweight drag-and-drop experience.

### Persistence
Data is automatically synced to `localStorage`. The application handles potentially corrupted data gracefully by wrapping parsing logic in a try-catch block.
