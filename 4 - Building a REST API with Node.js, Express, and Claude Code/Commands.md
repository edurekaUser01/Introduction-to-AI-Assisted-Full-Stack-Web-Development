
### Install the Thunder Client Extension
1. Open **VS Code**.
2. Navigate to **Extensions** using **Ctrl+Shift+X**.
3. Search for **Thunder Client** and install the extension.
4. Verify that the Thunder Client icon appears in the VS Code Activity Bar.

### Create the API Project
```powershell
mkdir C:\book-tracker-api
```

Open `C:\book-tracker-api` in VS Code.

### Initialize the Node.js Project
```powershell
npm init -y
```

### Install Express
```powershell
npm install express
```

### Plan the REST API Endpoints
Enter the following prompt in the Claude Code panel:

```text
I want to build a simple REST API for my Book Tracker. Plan the endpoints for books: list all, get one, add, update and delete. Show them as a short table with the HTTP method, URL and what each one does. Don't write any code yet.
```

### Generate the Express REST API
Enter the following prompt in the Claude Code panel:

```text
Build this API with Express. Keep the books in an array for now. Put the routes in routes/books.js and the logic in controllers/booksController.js. In server.js, use express.json() to read JSON, mount the routes at /api/books, and add a 404 handler for unknown routes and an error handler. Read the PORT from a .env file and add a dev script to package.json that runs node --watch --env-file=.env server.js. Return 201 when a book is added, 204 when one is deleted, and 404 with a message when a book isn't found.
```

### Start the API Server
```powershell
npm run dev
```

### Test the REST API Using Thunder Client
Open **Thunder Client > New Request** and test the following endpoints.

| Method | URL | Request Body |
| --- | --- | --- |
| GET | `http://localhost:3000/api/books` | None |
| POST | `http://localhost:3000/api/books` | See JSON below |
| PATCH | `http://localhost:3000/api/books/<id>` | See JSON below |
| DELETE | `http://localhost:3000/api/books/<id>` | None |
| GET | `http://localhost:3000/api/books/<id>` | None |

**POST request body:**

```json
{
  "title": "Dracula",
  "author": "Bram Stoker",
  "status": "Reading"
}
```

**PATCH request body:**

```json
{
  "status": "Finished"
}
```

Replace `<id>` with the ID returned when Dracula is created.
