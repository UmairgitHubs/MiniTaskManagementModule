# Mini Task Management Module

A simple full-stack task management app built with Nuxt 3 and Laravel. This was built as a technical assessment focusing on clean architecture and best practices.

## Candidate Information

- **Full Name**: Muhammad Umair
- **Phone / WhatsApp**: 03212217373
- **Backend**: Laravel 10
- **GitHub Repository**: https://github.com/UmairgitHubs/MiniTaskManagementModule
- **Time Consumed**: ~1 hour 40 minutes

## Tech Stack

- **Frontend**: Nuxt 3, Vue 3 (Composition API), TypeScript, Pinia
- **Backend**: Laravel 10, JWT Authentication
- **Database**: MySQL (can use SQLite for local dev)

## Quick Setup

### Backend

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan jwt:secret
php artisan migrate
php artisan db:seed
php artisan serve
```

The API will run on `http://localhost:8000`

**Test User:**

- Email: `test@example.com`
- Password: `password123`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The app will run on `http://localhost:3000`

## Project Structure

```
frontend/
  ├── stores/        # Pinia stores (auth, task)
  ├── composables/   # useApi composable
  ├── pages/         # login.vue, tasks.vue
  └── middleware/    # auth middleware

backend/
  ├── app/Http/Controllers/  # AuthController, TaskController
  ├── app/Http/Requests/     # Form validation
  ├── app/Models/            # User, Task
  └── routes/api.php         # API routes
```

## Architecture Decisions

### Frontend

I used **Pinia stores** to keep all API calls out of components. The `useApi()` composable handles authentication headers and error handling centrally. Components just call store methods - keeps things clean.

Authentication persists via localStorage with a client-side plugin that restores the token on page refresh.

### Backend

Standard Laravel structure with form request validation. JWT middleware protects all task routes. Each user can only access their own tasks (checked in controllers).

## Features

- Login/Logout with JWT
- Create, read, update, delete tasks
- Toggle task completion
- Filter tasks (All/Completed/Pending)
- Auth persists on page refresh

## API Endpoints

- `POST /api/login` - Login
- `GET /api/tasks` - Get tasks
- `POST /api/tasks` - Create task
- `PATCH /api/tasks/{id}` - Update task
- `DELETE /api/tasks/{id}` - Delete task

All task endpoints require JWT token in `Authorization: Bearer {token}` header.

## What I'd Improve

Given more time, I'd add:

- Better error handling and user feedback
- Unit tests for stores and API endpoints
- Token refresh mechanism
- Optimistic UI updates
- More comprehensive TypeScript types

## Notes

- Uses MySQL by default (update `.env` for SQLite if preferred)
- JWT tokens stored in localStorage (consider httpOnly cookies for production)
- CORS is open for development - restrict in production
