this is a simple RESTful API for managing books with JWT authentication, built with Node.js, Express, and PostgreSQL.

## 📌 Features

- JWT-based authentication
- Read operation for books
- PostgreSQL database integration
- Secure API endpoints

## 📚 API Documentation

### 1. Authentication API

### 2. Books API

**Base URL:** `/api/books`

| Endpoint       | Method | Description                | Required Headers          |
|----------------|--------|----------------------------|---------------------------|
| `/contentcloud/books`            | GET    | Get all books              | `Authorization: Bearer <token>` |
| `/contentcloud/book/:id`         | GET    | Get single book by ID      | `Authorization: Bearer <token>` |


## 🚀 Getting Started

### Prerequisites

- Node.js (v14+)
- PostgreSQL (v12+)
- npm or yarn

### Installation

1. Clone the repository:
   git clone https://github.com/yourusername/book-api.git
   cd yourlocalPath/book-api

   npm install
    # or
    yarn install


  Set up environment variables to connect To Database and initiate the secure key:

Create a .env file in the root directory

Add the following variables:

DB_HOST=localhost
DB_USER=your_db_username
DB_PASSWORD=your_db_password
DB_NAME=book_db
DB_PORT=5432
JWT_SECRET=your_random_secret_key
PORT=3000