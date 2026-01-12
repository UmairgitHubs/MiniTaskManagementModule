# Quick Setup Guide

## Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   composer install
   ```

3. **Setup environment:**
   ```bash
   cp .env.example .env
   php artisan key:generate
   php artisan jwt:secret
   ```

4. **Create database:**
   ```bash
   touch database/database.sqlite
   ```

5. **Run migrations and seed:**
   ```bash
   php artisan migrate
   php artisan db:seed
   ```

6. **Start server:**
   ```bash
   php artisan serve
   ```

Backend will run on `http://localhost:8000`

**Test User:**
- Email: `test@example.com`
- Password: `password123`

## Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

Frontend will run on `http://localhost:3000`

## Testing the Application

1. Open `http://localhost:3000` in your browser
2. You'll be redirected to the login page
3. Login with the test credentials above
4. You'll be redirected to the tasks page
5. Try creating, toggling, and deleting tasks
6. Test the filter functionality (All/Completed/Pending)

## Troubleshooting

### Backend Issues

- **JWT Secret Error**: Make sure you ran `php artisan jwt:secret`
- **Database Error**: Ensure `database/database.sqlite` exists and is writable
- **CORS Error**: The backend includes CORS middleware, but if issues persist, check the `HandleCors` middleware

### Frontend Issues

- **API Connection Error**: Ensure the backend is running on port 8000, or update `API_BASE_URL` in frontend `.env`
- **Build Errors**: Make sure you're using Node.js 18+ and run `npm install` again

