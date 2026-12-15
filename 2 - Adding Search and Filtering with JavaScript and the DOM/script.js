const books = [
  { title: "To Kill a Mockingbird", author: "Harper Lee", status: "Finished" },
  { title: "1984", author: "George Orwell", status: "Reading" },
  { title: "Pride and Prejudice", author: "Jane Austen", status: "To Read" },
  { title: "The Hobbit", author: "J.R.R. Tolkien", status: "Reading" },
  { title: "Moby-Dick", author: "Herman Melville", status: "To Read" },
  { title: "Jane Eyre", author: "Charlotte Brontë", status: "Finished" }
];

const searchInput = document.getElementById("search");
const statusFilter = document.getElementById("status-filter");
const container = document.getElementById("book-container");
const noResults = document.getElementById("no-results");

// Turns a status like "To Read" into the dropdown value "to-read".
function toFilterValue(status) {
  return status.toLowerCase().replace(/\s+/g, "-");
}

function createCard(book) {
  const card = document.createElement("article");
  card.className = "book-card";

  const title = document.createElement("h3");
  title.textContent = book.title;

  const author = document.createElement("p");
  author.textContent = "Author: " + book.author;

  const statusLine = document.createElement("p");
  statusLine.textContent = "Status: ";
  const status = document.createElement("span");
  status.className = "status";
  status.textContent = book.status;
  statusLine.appendChild(status);

  card.append(title, author, statusLine);
  return card;
}

function renderBooks() {
  const query = searchInput.value.trim().toLowerCase();
  const selectedStatus = statusFilter.value;

  const matches = books.filter(function (book) {
    const matchesSearch =
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query);
    const matchesStatus =
      selectedStatus === "all" || toFilterValue(book.status) === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  container.replaceChildren();
  matches.forEach(function (book) {
    container.appendChild(createCard(book));
  });

  noResults.hidden = matches.length > 0;
}

searchInput.addEventListener("input", renderBooks);
statusFilter.addEventListener("change", renderBooks);

renderBooks();
