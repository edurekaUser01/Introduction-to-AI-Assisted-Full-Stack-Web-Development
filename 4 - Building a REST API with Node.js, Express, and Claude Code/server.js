const express = require('express');
const booksRouter = require('./routes/books');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use('/api/books', booksRouter);

// 404 handler for routes that don't exist
app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.method} ${req.originalUrl} not found` });
});

// Error handler (4 arguments tells Express this handles errors)
app.use((err, req, res, next) => {
  // Errors such as malformed JSON carry their own status (e.g. 400)
  const status = err.status || err.statusCode || 500;
  if (status >= 500) console.error(err);

  res.status(status).json({
    message: status >= 500 ? 'Internal server error' : err.message,
  });
});

app.listen(PORT, () => {
  console.log(`Book Tracker API running on http://localhost:${PORT}`);
});
