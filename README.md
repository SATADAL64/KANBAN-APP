# Kanban Pro — Premium Task Management

A cinematic, Awwwards-level Kanban board built with **React + TypeScript + Vite**. Combines editorial aesthetics with enterprise-grade task management.

## ✨ Features

- **200vh Hero Experience** — GSAP-powered scroll animations, parallax floating cards, magnetic CTA, grain overlay
- **Drag & Drop Board** — @dnd-kit powered, cross-column drag, touch-friendly, 60fps
- **Full CRUD** — Create, edit, delete tasks with Framer Motion modals
- **Priority System** — Low / Medium / High with color indicators
- **Search & Filter** — Real-time text search + priority filter chips
- **localStorage Persistence** — Zero data loss on refresh
- **Smooth Scroll** — Lenis-powered buttery scrolling
- **Responsive** — Mobile-first, horizontally scrollable columns on mobile

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + TypeScript |
| Build | Vite 7 |
| Animation | GSAP 3 + Framer Motion |
| Drag & Drop | @dnd-kit |
| Smooth Scroll | Lenis |
| Persistence | localStorage |
| Styling | Vanilla CSS (variables + Grid/Flexbox) |

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## 📦 Production Build

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Board/       # Board, Column, TaskCard
│   ├── Hero/        # Hero section with GSAP animations
│   ├── Modals/      # TaskModal, DeleteConfirm
│   └── UI/          # SearchBar
├── hooks/           # useKanbanStore, useLenis
├── lib/             # localStorage abstraction
├── types/           # TypeScript types
└── styles/          # (in index.css)
```

## 🎨 Design System

- **Background**: `#0b0b0b` deep carbon
- **Surface**: `#111111`
- **Accent**: `#ffffff` pure white
- **Headings**: Antonio (700, uppercase, tight tracking)
- **Body**: Inter (400-600)

## 📄 License

MIT
