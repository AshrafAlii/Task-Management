# TaskFlow — Task Management System

A full-stack task management application built with **Node.js + TypeScript** (Backend) and **Next.js + TypeScript** (Frontend).

## Tech Stack

### Backend
- **Node.js + Express** with TypeScript
- **Prisma ORM** with SQLite (easily switchable to PostgreSQL/MySQL)
- **JWT** authentication (Access + Refresh tokens)
- **bcryptjs** for password hashing
- **express-validator** for input validation

### Frontend
- **Next.js 14** (App Router) with TypeScript
- **Tailwind CSS** for styling
- **Axios** with automatic token refresh interceptor
- **react-hot-toast** for notifications

---

## Project Structure

```
task-management/
├── backend/              # Node.js + Express API
│   ├── prisma/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── config/       # Prisma client
│   │   ├── controllers/  # Auth & Task controllers
│   │   ├── middleware/   # Auth, error, validation
│   │   ├── routes/       # Express routes
│   │   ├── types/        # TypeScript types
│   │   ├── utils/        # JWT utilities
│   │   └── index.ts      # Entry point
│   ├── .env
│   └── package.json
│
└── frontend/             # Next.js web app
    ├── src/
    │   ├── app/          # Next.js App Router pages
    │   │   ├── login/
    │   │   ├── register/
    │   │   └── dashboard/
    │   ├── components/
    │   │   ├── layout/   # Navbar, ProtectedRoute
    │   │   ├── tasks/    # TaskCard, TaskModal, etc.
    │   │   └── ui/       # Pagination
    │   ├── context/      # AuthContext (React Context)
    │   ├── hooks/        # useTasks hook
    │   ├── lib/          # API client, utils
    │   └── types/        # TypeScript types
    └── package.json
```

---

## Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

---

### 1. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env if needed (defaults work for local dev)

# Generate Prisma client and run migrations
npx prisma generate
npx prisma migrate dev --name init

# Start the development server
npm run dev
```

The API will be running at **http://localhost:5000**

---

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be running at **http://localhost:3000**

---

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Login |
| POST | `/auth/refresh` | Refresh access token |
| POST | `/auth/logout` | Logout |

### Tasks (All require `Authorization: Bearer <token>`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/tasks` | List tasks (with pagination, filtering, search) |
| POST | `/tasks` | Create a task |
| GET | `/tasks/:id` | Get a task |
| PATCH | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |
| POST | `/tasks/:id/toggle` | Toggle task status |

### Query Parameters for `GET /tasks`
| Param | Type | Description |
|-------|------|-------------|
| `page` | number | Page number (default: 1) |
| `limit` | number | Items per page (default: 10, max: 50) |
| `status` | string | Filter by status: `PENDING`, `IN_PROGRESS`, `COMPLETED` |
| `priority` | string | Filter by priority: `LOW`, `MEDIUM`, `HIGH` |
| `search` | string | Search in title and description |
| `sortBy` | string | Sort field: `createdAt`, `title`, `dueDate`, `priority` |
| `sortOrder` | string | `asc` or `desc` |

---

## Features

### Backend
- ✅ User registration & login with JWT (access + refresh tokens)
- ✅ Password hashing with bcrypt
- ✅ Automatic token refresh flow
- ✅ Full task CRUD with ownership checks
- ✅ Pagination, filtering, and search
- ✅ Input validation with proper HTTP status codes
- ✅ TypeScript throughout

### Frontend
- ✅ Login & Registration pages with validation
- ✅ Auth token storage + automatic refresh via Axios interceptor
- ✅ Protected routes
- ✅ Task dashboard with stats summary
- ✅ Create, edit, delete, toggle tasks
- ✅ Filter by status and priority, search by title
- ✅ Pagination
- ✅ Toast notifications for all actions
- ✅ Responsive design (mobile + desktop)
- ✅ Loading skeletons

---

## Environment Variables

### Backend (`.env`)
```env
DATABASE_URL="file:./dev.db"
JWT_ACCESS_SECRET="your-secret-key"
JWT_REFRESH_SECRET="your-refresh-secret-key"
JWT_ACCESS_EXPIRES_IN="15m"
JWT_REFRESH_EXPIRES_IN="7d"
PORT=5000
FRONTEND_URL="http://localhost:3000"
NODE_ENV="development"
```

### Frontend (`.env.local`)
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

---

## Production Notes

1. **Database**: Replace SQLite with PostgreSQL by updating `DATABASE_URL` and the `provider` in `prisma/schema.prisma`
2. **Secrets**: Use strong random values for JWT secrets
3. **CORS**: Update `FRONTEND_URL` to your production domain
4. **HTTPS**: Always use HTTPS in production
