# PRODIGY_BD_02 – Database Integration

## Project Overview

This project implements persistent database storage in a Node.js and Express REST API using MySQL and Prisma ORM.

It provides CRUD operations for managing users and stores user information permanently in a MySQL database.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- MySQL
- Prisma ORM
- Prisma MariaDB Adapter
- dotenv
- Postman

## Features

- MySQL database integration
- Prisma ORM configuration
- Create new users
- Retrieve all users
- Retrieve a user by ID
- Update existing users
- Delete users
- Input validation
- Duplicate email prevention
- Error handling
- Persistent data storage

## API Endpoints

Base URL: http://localhost:5000

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/users | Create a user |
| GET | /api/users | Retrieve all users |
| GET | /api/users/:id | Retrieve a user by ID |
| PUT | /api/users/:id | Update a user |
| DELETE | /api/users/:id | Delete a user |

## Database Configuration

The project uses MySQL as its database and Prisma ORM for database operations.

Database name: prodigy_bd_02

User model fields:

- id
- name
- email
- age

Email addresses are unique to prevent duplicate user records.

## Installation

Install dependencies:

    npm install

Generate Prisma Client:

    npx prisma generate

Run database migrations:

    npx prisma migrate deploy

Start the development server:

    npm run dev

Server URL:

    http://localhost:5000

## Environment Variables

Create a .env file in the project root and configure:

- DATABASE_URL
- DATABASE_HOST
- DATABASE_PORT
- DATABASE_USER
- DATABASE_PASSWORD
- DATABASE_NAME

Never upload the .env file or expose database credentials on GitHub.

## Testing

All CRUD API endpoints were tested using Postman.

Verified:

- User creation
- Retrieve all users
- Retrieve user by ID
- User updates
- User deletion
- Input validation
- Duplicate email handling
- MySQL database connectivity
- Persistent data storage

## Learning Outcomes

Learned how to integrate MySQL with a Node.js backend using Prisma ORM, perform database CRUD operations, manage database migrations, and handle persistent application data.

## Internship

Prodigy InfoTech – Backend Web Development Internship

Task 2: Database Integration