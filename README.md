# Kanban Board

![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=0F172A)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.1-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![dnd kit](https://img.shields.io/badge/dnd--kit-Drag%20%26%20Drop-7C3AED?style=for-the-badge)
![ESLint](https://img.shields.io/badge/ESLint-10.6-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)

A polished Kanban board for organizing tasks across workflow stages. Cards can be created, edited, deleted, and moved between columns with drag and drop. Board data is saved locally in the browser, so your workspace stays intact between visits.

## Features

- Drag-and-drop cards between columns using `@dnd-kit`.
- Add new columns and cards directly from the board.
- Edit or delete cards with compact icon controls.
- Delete entire columns with confirmation prompts.
- Persist board state with `localStorage`.
- Responsive horizontal board layout for smaller screens.
- Status-based visual accents for Todo, In Progress, Review, and Done.
- Clean Frost White, Slate, Blue, Violet, Pink, and Green color system.

## Tech Stack

- **React 19** for the component-based UI.
- **TypeScript** for safer application state and board data types.
- **Vite** for fast local development and production builds.
- **@dnd-kit/core** and **@dnd-kit/sortable** for accessible drag-and-drop behavior.
- **Lucide React** for crisp action and status icons.
- **ESLint** for code quality checks.
- **CSS custom properties** for the reusable theme palette.

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Run lint checks:

```bash
npm run lint
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

```text
src/
  components/
    Board.tsx      # Board state actions and drag/drop orchestration
    Card.tsx       # Sortable task card UI
    Column.tsx     # Droppable column UI
  data/
    initialBoard.ts
  types/
    board.ts
  App.tsx          # App shell, persistence, and summary stats
  App.css          # Board and component styling
  index.css        # Global theme variables and base styles
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server. |
| `npm run build` | Type-check and create a production build. |
| `npm run lint` | Run ESLint across the project. |
| `npm run preview` | Preview the production build locally. |
