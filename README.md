# Todo List Management System

A full-stack Todo List Management System with a Laravel 12 REST API backend and a React 19 + Vite frontend.

## Features

- User registration, login, and logout with Laravel Sanctum tokens
- Protected API routes
- Dashboard with task and category counts
- Category CRUD
- Task CRUD
- Mark tasks as complete
- Filter tasks by category
- Responsive React interface with Tailwind CSS
- Toast notifications for success and validation errors

## Tech Stack

### Backend

- Laravel 12
- MySQL
- Laravel Sanctum
- Eloquent ORM
- Form Request validation

### Frontend

- React 19
- Vite
- Tailwind CSS
- Axios
- React Router DOM
- React Hook Form
- React Toastify
- Context API

## Project Structure

```text
TodoList/
  backend/    Laravel REST API
  frontend/   React Vite frontend
```

## Backend Setup

```bash
cd backend
composer install
copy .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve
```

Set your MySQL details in `backend/.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=todo-list
DB_USERNAME=root
DB_PASSWORD=
```

The backend API runs at:

```text
http://127.0.0.1:8000/api
```

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at:

```text
http://127.0.0.1:5173
```

## How To Access

1. Start MySQL.
2. Start the Laravel backend with `php artisan serve`.
3. Start the React frontend with `npm run dev`.
4. Open `http://127.0.0.1:5173`.
5. Register a new account.
6. Login and manage categories and tasks.

## Main API Endpoints

### Auth

- `POST /api/register`
- `POST /api/login`
- `POST /api/logout`

### Categories

- `GET /api/categories`
- `POST /api/categories`
- `PUT /api/categories/{id}`
- `DELETE /api/categories/{id}`

### Tasks

- `GET /api/tasks`
- `POST /api/tasks`
- `PUT /api/tasks/{id}`
- `DELETE /api/tasks/{id}`
- `PATCH /api/tasks/{id}/complete`

## API Response Format

```json
{
  "success": true,
  "message": "",
  "data": {}
}
```

## Notes

- Do not commit `.env`, `vendor`, `node_modules`, or build output.
- If your local database already has old tables, run migrations after confirming the schema matches the app.
