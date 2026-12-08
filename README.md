# Books API

A RESTful API built with **Node.js, Express.js, Prisma ORM 7, and PostgreSQL** to manage a collection of books.

## 1. Project Overview

Books API is a backend application that allows users to manage books in a library.

It provides endpoints to create, retrieve, update, and delete books using HTTP requests.

## 2. Technologies Used

- Node.js
- Express.js
- Prisma ORM 7
- PostgreSQL
- JavaScript (ES Modules)
- Nodemon

## 3. Features

- Create a new book.
- Retrieve all books.
- Retrieve a book by its ID.
- Update an existing book.
- Delete a book.
- Validate required fields.
- Prevent duplicate ISBN values.
- Handle errors using appropriate HTTP status codes.

## 4. Book Model

Each book contains the following fields:

| Field | Type | Description |
|---|---|---|
| id | Integer | Unique book identifier |
| title | String | Book title |
| author | String | Book author |
| genre | String (optional) | Book category |
| pages | Integer | Number of pages |
| isbn | String | Unique ISBN |
| available | Boolean | Availability status |
| createdAt | DateTime | Creation date |

## 5. API Endpoints

Base URL: `http://localhost:3000`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/books` | Create a new book |
| GET | `/books` | Retrieve all books |
| GET | `/books/:id` | Retrieve a book by ID |
| PUT | `/books/:id` | Update a book |
| DELETE | `/books/:id` | Delete a book |

### POST /books

Creates a new book.

Example request:

```json
{
  "title": "Clean Code",
  "author": "Robert C. Martin",
  "genre": "Programming",
  "pages": 464,
  "isbn": "9780132350884"
}
```

Expected response: `201 Created`

### GET /books

Retrieves all books.

Expected response: `200 OK`

### GET /books/:id

Retrieves a specific book using its ID.

Expected responses:
- `200 OK`
- `404 Not Found`

### PUT /books/:id

Updates an existing book.

Expected responses:
- `200 OK`
- `404 Not Found`
- `409 Conflict` (duplicate ISBN)

### DELETE /books/:id

Deletes a book using its ID.

Expected responses:
- `204 No Content`
- `404 Not Found`

## 6. Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- PostgreSQL
- npm

### Step 1: Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Navigate to the project folder

```bash
cd books-api
```

### Step 3: Install dependencies

```bash
npm install
```

### Step 4: Configure environment variables

Create a `.env` file in the project root:

```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/library_db?schema=public"
```

Replace `YOUR_PASSWORD` with your PostgreSQL password.

### Step 5: Generate Prisma Client

```bash
npx prisma generate
```

### Step 6: Apply database migrations

```bash
npx prisma migrate deploy
```

### Step 7: Start the development server

```bash
npm run dev
```

The API will be available at:

`http://localhost:3000`

## 7. Testing

The API endpoints can be tested using the VS Code REST Client extension.

The test requests are available in the `books.rest` file.

## 8. Error Handling

The API uses the following HTTP status codes:

| Status Code | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Resource created |
| 204 | Resource deleted successfully |
| 400 | Missing required fields |
| 404 | Book not found |
| 409 | Duplicate ISBN |
| 500 | Internal server error |

## 9. Security

- Environment variables are stored in `.env`.
- The `.env` file should not be committed to GitHub.
- Database credentials should remain private.

## 10. Author

Developed as a backend development learning project.