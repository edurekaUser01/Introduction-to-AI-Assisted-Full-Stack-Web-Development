// Books are kept in memory for now. They reset when the server restarts.
let books = [
  { id: 1, title: "Pride and Prejudice", author: "Jane Austen", status: "Finished" },
  { id: 2, title: "Frankenstein", author: "Mary Shelley", status: "To Read" },
];
let nextId = 3;

// GET /api/books
function getBooks(req, res) {
  res.json(books);
}

// GET /api/books/:id
function getBook(req, res) {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }
  res.json(book);
}

// POST /api/books
function createBook(req, res) {
  const { title, author, status } = req.body;
  if (!title || !author) {
    return res.status(400).json({ message: "Title and author are required" });
  }
  const book = { id: nextId++, title, author, status: status || "To Read" };
  books.push(book);
  res.status(201).json(book);
}

// PATCH /api/books/:id
function updateBook(req, res) {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }
  const { title, author, status } = req.body;
  if (title) book.title = title;
  if (author) book.author = author;
  if (status) book.status = status;
  res.json(book);
}

// DELETE /api/books/:id
function deleteBook(req, res) {
  const index = books.findIndex((b) => b.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Book not found" });
  }
  books.splice(index, 1);
  res.status(204).end();
}

module.exports = { getBooks, getBook, createBook, updateBook, deleteBook };