const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let books = [
  { id: 1, title: "To Kill a Mockingbird", author: "Harper Lee" },
  { id: 2, title: "1984", author: "George Orwell" },
  { id: 3, title: "Pride and Prejudice", author: "Jane Austen" }
];

const generateId = () => books.length > 0 ? Math.max(...books.map(b => b.id)) + 1 : 1;

app.get('/api/books', (req, res) => {
  res.json({ success: true, count: books.length, data: books });
});

app.get('/api/books/:id', (req, res) => {
  const book = books.find(b => b.id === parseInt(req.params.id));
  if (!book) return res.status(404).json({ success: false, message: 'Book not found' });
  res.json({ success: true, data: book });
});

app.post('/api/books', (req, res) => {
  const { title, author } = req.body;
  if (!title || !author) return res.status(400).json({ success: false, message: 'Please provide both title and author' });

  const newBook = { id: generateId(), title: title.trim(), author: author.trim() };
  books.push(newBook);
  res.status(201).json({ success: true, message: 'Book created successfully', data: newBook });
});

app.put('/api/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { title, author } = req.body;
  const index = books.findIndex(b => b.id === id);
  if (index === -1) return res.status(404).json({ success: false, message: 'Book not found' });
  if (!title || !author) return res.status(400).json({ success: false, message: 'Please provide both title and author' });

  books[index] = { id, title: title.trim(), author: author.trim() };
  res.json({ success: true, message: 'Book updated successfully', data: books[index] });
});

app.delete('/api/books/:id', (req, res) => {
  const index = books.findIndex(b => b.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ success: false, message: 'Book not found' });

  const deletedBook = books.splice(index, 1)[0];
  res.json({ success: true, message: 'Book deleted successfully', data: deletedBook });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    success: true, 
    message: 'Server is healthy', 
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
  console.log(`📚 Open http://localhost:${PORT} to view frontend`);
});
