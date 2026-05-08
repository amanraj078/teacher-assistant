# Teacher Assistant

> A modern classroom management dashboard focused on reducing repetitive administrative work for teachers.

Teacher Assistant is a full-stack SaaS-style application built to explore how thoughtful frontend engineering can improve classroom workflows.

The project focuses heavily on:

* fast and responsive UI interactions
* optimistic updates
* spreadsheet-style data handling
* scalable state management
* polished dashboard UX

Built with React, Redux Toolkit, TanStack Query, Express, Prisma, and PostgreSQL.

---

# Why I Built This

Teachers spend a significant amount of time on repetitive classroom administration:

* tracking attendance
* managing assignments
* updating grades
* monitoring student performance

This project explores how modern frontend architecture and well-designed workflows can reduce friction in those daily tasks.

Instead of building another basic CRUD dashboard, the goal was to create something that feels closer to a real SaaS product:

* responsive
* keyboard-friendly
* visually polished
* fast to interact with
* scalable in architecture

---

# Product Highlights

## Student Management

* Search, filter, and sort students
* Attendance tracking with optimistic updates
* Student profile drawer
* URL-friendly filter architecture
* Normalized Redux state structure

## Assignment Workflow

* Create and manage classroom assignments
* Draft and published assignment states
* Optimistic UI creation flow
* React Query cache synchronization
* Toast feedback and loading states

## Gradebook Experience

* Spreadsheet-style grading table
* Inline editing
* Autosaving grade updates
* Save status indicators
* Automatic average calculation
* Dense table UX with responsive layout

## Dashboard Analytics

* Attendance statistics
* Average grade metrics
* Assignment activity overview
* Real-time dashboard synchronization with backend data
* Responsive chart visualizations

## UX & Product Polish

* Dark-mode-first SaaS design
* Command palette (Ctrl + K)
* Smooth micro-interactions with Framer Motion
* Loading skeletons
* Empty states
* Error boundaries
* Responsive dashboard layout

---

# Architecture Decisions

## Redux Toolkit for Client State

Redux manages highly interactive UI state such as:

* student filters
* attendance state
* grade editing
* autosave indicators

This keeps local application state centralized and predictable.

## TanStack Query for Server State

React Query handles:

* async fetching
* optimistic updates
* cache invalidation
* background synchronization
* loading/error states

Separating server-state from UI-state keeps the architecture scalable and maintainable.

## Prisma + PostgreSQL

Prisma provides type-safe database access while PostgreSQL models persistent classroom data realistically.

The backend intentionally remains simple and structured:

* Express routes
* controller-based organization
* Prisma ORM layer
* REST API architecture

---

# Tech Stack

## Frontend

| Technology      | Purpose                  |
| --------------- | ------------------------ |
| React + Vite    | Frontend application     |
| Tailwind CSS    | Styling system           |
| Redux Toolkit   | Client state management  |
| TanStack Query  | Server state management  |
| Framer Motion   | UI animations            |
| Recharts        | Dashboard visualizations |
| React Hot Toast | Notifications            |
| Lucide React    | Icons                    |

## Backend

| Technology        | Purpose                    |
| ----------------- | -------------------------- |
| Node.js + Express | REST API                   |
| Prisma ORM        | Database layer             |
| PostgreSQL        | Persistent storage         |
| Axios             | Frontend API communication |

---

# Application Features

## Students

* Student roster management
* Attendance tracking
* Optimistic attendance updates
* Search, filtering, and sorting
* Student detail drawer

## Assignments

* Assignment creation workflow
* Draft and published statuses
* Optimistic assignment creation
* Responsive assignment cards

## Gradebook

* Inline grade editing
* Autosave workflow
* Save status indicators
* Dynamic average calculations

## Dashboard

* Attendance rate tracking
* Pending assignments overview
* Average grade metrics
* Activity visualization

---

# API Endpoints

| Method | Endpoint                 | Description               |
| ------ | ------------------------ | ------------------------- |
| GET    | /students                | Fetch all students        |
| PATCH  | /students/:id/attendance | Toggle attendance         |
| GET    | /assignments             | Fetch assignments         |
| POST   | /assignments             | Create assignment         |
| GET    | /grades                  | Fetch grades              |
| PATCH  | /grades/:id              | Update grades             |
| GET    | /dashboard               | Fetch dashboard analytics |

---

# Project Structure

```txt
teacher-assistant/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── features/
│   │   ├── pages/
│   │   ├── api/
│   │   ├── app/
│   │   └── lib/
│
├── backend/
│   ├── prisma/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middleware/
│   │   └── lib/
```

---

# Screenshots

## Dashboard

![alt text](image.png)

## Students Page

![alt text](image-1.png)

## Assignments Workflow

![alt text](image-2.png)

## Gradebook

![alt text](image-3.png)

---

# Local Development Setup

## Prerequisites

* Node.js (18+ recommended)
* PostgreSQL database
* npm or yarn

---

## Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/`:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
PORT=5000
```

Run migrations:

```bash
npx prisma migrate dev --name init
```

Seed sample data:

```bash
npx prisma db seed
```

Start backend server:

```bash
npm run dev
```

Backend runs on:

```txt
http://localhost:5000
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```txt
http://localhost:5173
```

---

# Performance & UX Considerations

* Optimistic UI updates reduce perceived latency
* Autosave prevents accidental data loss
* Query caching minimizes unnecessary requests
* Loading skeletons improve perceived responsiveness
* Responsive layout supports tablet usage
* Component architecture prioritizes reusability

---

# Future Improvements

* Real-time classroom synchronization
* Role-based authentication
* CSV export for grade reports
* Offline-first support
* Accessibility improvements
* Teacher collaboration tools
* Notifications and reminders

---

# What This Project Demonstrates

This project was intentionally designed to showcase:

* scalable frontend architecture
* advanced React patterns
* modern async state management
* polished dashboard UX
* dense table interactions
* optimistic UI workflows
* frontend/backend integration
* SaaS-style product thinking

---

