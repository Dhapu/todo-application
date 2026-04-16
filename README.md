# Angular Todo Application

A modern Angular todo app built with TypeScript, standalone components, and LocalStorage persistence. It includes task management essentials like create, edit, complete, delete, search, filtering, due dates, priority levels, dark mode, and drag-and-drop reordering in a responsive UI.

## Live Project Summary

This project was built as a clean, modular Angular workspace with:

- Standalone Angular components
- Two-way data binding with `ngModel`
- Structural directives like `ngFor` and `ngIf`
- A dedicated todo service for state management
- Persistent storage with `localStorage`
- Mobile-friendly responsive layout
- Light and dark theme support

## Features

### Core Features

- Add new todo tasks
- Display all todos in a clean list view
- Mark tasks as completed or incomplete
- Edit and update existing tasks
- Delete tasks instantly

### Advanced Features

- Filter by `All`, `Completed`, and `Pending`
- Search tasks by title, priority, or due date
- Set due dates for each task
- Assign priority levels: `High`, `Medium`, `Low`
- Persist todos in the browser using `LocalStorage`
- Drag and drop tasks to reorder them
- Toggle dark mode

## Tech Stack

- Angular 21
- TypeScript
- HTML
- CSS
- RxJS

## Project Structure

```text
src/
  app/
    components/
      filter-buttons/
      header/
      todo-input-form/
      todo-item/
      todo-list/
    models/
      todo.model.ts
    services/
      todo.service.ts
    app.component.ts
  assets/
  index.html
  main.ts
  styles.css
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm start
```

Open `http://localhost:4200/` in your browser.

### 3. Build for production

```bash
npm run build
```

The production output is generated in `dist/todo-application/`.

## Available Scripts

- `npm start` runs the Angular dev server
- `npm run build` creates a production build
- `npm run watch` builds in watch mode for development

## Screenshots

Screenshots can be added here once browser captures are exported from a local run:

```text
docs/
  preview-light.png
  preview-dark.png
```

Suggested GitHub README section:

- Light mode dashboard
- Dark mode dashboard
- Mobile responsive layout

## Why This Project Stands Out

- Clean component-based structure
- Easy to extend with categories, authentication, or backend APIs
- Friendly UI with a polished light/dark visual system
- Practical Angular patterns for beginners and portfolio projects

## Future Enhancements

- Backend integration with a database
- User authentication
- Calendar view for due dates
- Labels or tags for grouping tasks
- Unit tests and end-to-end tests
