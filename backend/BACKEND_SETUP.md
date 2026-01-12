# Backend Setup Instructions

## Prerequisites
- PHP 8.1 or higher
- Composer
- SQLite (or MySQL/PostgreSQL)

## Installation Steps

1. **Install Dependencies**
   ```bash
   composer install
   ```

2. **Environment Configuration**
   ```bash
   cp .env.example .env
   php artisan key:generate
   php artisan jwt:secret
   ```

3. **Database Setup**
   
   For SQLite (default):
   ```bash
   touch database/database.sqlite
   ```
   
   Or update `.env` for MySQL/PostgreSQL:
   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=your_database
   DB_USERNAME=your_username
   DB_PASSWORD=your_password
   ```

4. **Run Migrations**
   ```bash
   php artisan migrate
   ```

5. **Seed Database**
   ```bash
   php artisan db:seed
   ```
   
   This creates a test user:
   - Email: `test@example.com`
   - Password: `password123`

6. **Start Development Server**
   ```bash
   php artisan serve
   ```
   
   The API will be available at `http://localhost:8000`

## API Endpoints

### Public Endpoints
- `POST /api/login` - Authenticate and receive JWT token
  ```json
  {
    "email": "test@example.com",
    "password": "password123"
  }
  ```
  Response:
  ```json
  {
    "token": "eyJ0eXAiOiJKV1QiLCJhbGc..."
  }
  ```

### Protected Endpoints (Require JWT Token in Authorization Header)

- `GET /api/tasks` - Get all tasks for authenticated user
- `POST /api/tasks` - Create a new task
  ```json
  {
    "title": "My new task"
  }
  ```
- `PATCH /api/tasks/{id}` - Update task (toggle completion)
  ```json
  {
    "completed": true
  }
  ```
- `DELETE /api/tasks/{id}` - Delete a task

## Authentication

All protected endpoints require the JWT token in the Authorization header:
```
Authorization: Bearer {your_jwt_token}
```

## CORS Configuration

CORS is configured to allow all origins for development. For production, update `config/cors.php` to restrict allowed origins.

