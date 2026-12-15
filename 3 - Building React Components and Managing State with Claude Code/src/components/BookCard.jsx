function BookCard({ title, author, status }) {
  return (
    <div className="book-card">
      <h2>{title}</h2>
      <p>by {author}</p>
      <p>Status: {status}</p>
    </div>
  )
}

export default BookCard
