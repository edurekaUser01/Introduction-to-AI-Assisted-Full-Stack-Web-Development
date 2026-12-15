import { useState } from 'react'
import BookList from './components/BookList.jsx'
import './App.css'

const books = [
  { id: 1, title: 'To Kill a Mockingbird', author: 'Harper Lee', status: 'Read' },
  { id: 2, title: '1984', author: 'George Orwell', status: 'Reading' },
  { id: 3, title: 'Pride and Prejudice', author: 'Jane Austen', status: 'Want to read' },
  { id: 4, title: 'The Hobbit', author: 'J.R.R. Tolkien', status: 'Read' },
]

function App() {
  const [search, setSearch] = useState('')

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="app">
      <h1>Book Tracker</h1>
      <label htmlFor="search">Search books</label>
      <input
        id="search"
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <BookList books={filteredBooks} />
    </div>
  )
}

export default App
