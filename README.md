# Books REST API

A simple REST API for managing a collection of books using Node.js and Express with in-memory storage.

## Features

- Full CRUD operations (Create, Read, Update, Delete)
- In-memory storage (no database required)
- Input validation
- Error handling
- JSON responses with consistent structure

## Installation

1. Initialize the project:
\`\`\`bash
npm init -y
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install express
npm install --save-dev nodemon
\`\`\`

3. Start the server:
\`\`\`bash
npm start
# or for development with auto-restart:
npm run dev
\`\`\`

The server will start on `http://localhost:3000`

## API Endpoints

### Get All Books
- **GET** `/api/books`
- Returns all books in the collection

### Get Single Book
- **GET** `/api/books/:id`
- Returns a specific book by ID

### Create New Book
- **POST** `/api/books`
- Body: `{ "title": "Book Title", "author": "Author Name" }`
- Creates a new book

### Update Book
- **PUT** `/api/books/:id`
- Body: `{ "title": "Updated Title", "author": "Updated Author" }`
- Updates an existing book

### Delete Book
- **DELETE** `/api/books/:id`
- Deletes a book by ID

### Health Check
- **GET** `/health`
- Returns API status

## Testing with Postman

### 1. Get All Books
\`\`\`
GET http://localhost:3000/api/books
\`\`\`

### 2. Get Single Book
\`\`\`
GET http://localhost:3000/api/books/1
\`\`\`

### 3. Create New Book
\`\`\`
POST http://localhost:3000/api/books
Content-Type: application/json

{
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald"
}
\`\`\`

### 4. Update Book
\`\`\`
PUT http://localhost:3000/api/books/1
Content-Type: application/json

{
  "title": "To Kill a Mockingbird (Updated)",
  "author": "Harper Lee"
}
\`\`\`

### 5. Delete Book
\`\`\`
DELETE http://localhost:3000/api/books/1
\`\`\`

## Response Format

All responses follow this structure:

\`\`\`json
{
  "success": true/false,
  "message": "Description of the operation",
  "data": {}, // The actual data (for successful operations)
  "count": 0  // Number of items (for list operations)
}
\`\`\`

## Error Handling

The API includes proper error handling for:
- 404 Not Found (book doesn't exist)
- 400 Bad Request (missing required fields)
- 500 Internal Server Error (server errors)

## Sample Data

The API starts with 3 sample books:
1. "To Kill a Mockingbird" by Harper Lee
2. "1984" by George Orwell  
3. "Pride and Prejudice" by Jane Austen

