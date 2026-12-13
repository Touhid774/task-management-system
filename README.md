# Task Management System

A responsive Task Management Application built with Laravel REST API and React.

## Features

- User Registration and Login
- Token-based Authentication using Laravel Sanctum
- Create, Read, Update and Delete Tasks
- Category-based Task Organization
- Filter Tasks by Category and Status
- Search Tasks
- Update Task Status
- User-specific Task Management
- Responsive Design for Desktop, Tablet and Mobile

## Technology Stack

**Backend**

- Laravel
- PHP
- MySQL
- Laravel Sanctum

**Frontend**

- React
- JavaScript
- Axios
- TailWind CSS

**API Testing**

- Postman

## Backend Installation

```bash
cd backend
composer install
```

Create your `.env` file and configure your database.

```bash
php artisan key:generate
php artisan migrate
php artisan serve
```

Backend API URL:

`http://127.0.0.1:8000/api`

## Frontend Installation

```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

| Method | Endpoint    | Description      |
| ------ | ----------- | ---------------- |
| POST   | /register   | Register user    |
| POST   | /login      | Login user       |
| POST   | /logout     | Logout user      |
| GET    | /categories | Get categories   |
| GET    | /tasks      | Get user's tasks |
| POST   | /tasks      | Create task      |
| PUT    | /tasks/{id} | Update task      |
| DELETE | /tasks/{id} | Delete task      |

Protected endpoints require a Bearer Token.

## Authentication

The application uses Laravel Sanctum for API authentication. Each authenticated user can access and manage only their own tasks.

## Postman Collection

The Postman Collection is included in this project for API testing.

## Responsive Design

The application supports Desktop, Tablet and Mobile devices.
