import BookCard from './BookCard.jsx'

function BookList({ books }) {
  if (books.length === 0) {
    return <p>No books match your search.</p>
  }

  return (
    <div className="book-list">
      {books.map((book) => (
        <BookCard
          key={book.id}
          title={book.title}
          author={book.author}
          status={book.status}
        />
      ))}
    </div>
  )
}

export default BookList
