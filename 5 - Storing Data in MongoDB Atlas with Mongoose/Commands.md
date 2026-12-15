
### Create a Free MongoDB Atlas Account
1. Visit [https://www.mongodb.com/atlas](https://www.mongodb.com/atlas).
2. Create a free MongoDB Atlas account.
3. Sign in to the Atlas dashboard.

### Create a Free MongoDB Cluster
1. In MongoDB Atlas, select **Create**.
2. Choose the **Free** cluster option.
3. Keep the default cloud provider and region.
4. Select **Create Deployment**.

### Configure Database Access
1. Create a database user and securely save the generated password.
2. Add the current IP address to the Atlas access list when prompted.
3. Select **Drivers** as the connection method.
4. Copy the MongoDB connection string.

### Configure the MongoDB Connection String
Open `C:\book-tracker-api\.env` and add the following line below `PORT=3000`:

```dotenv
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-address>.mongodb.net/booktracker?retryWrites=true&w=majority
```

Replace the placeholders with the actual database credentials and cluster address.

**Important:** Keep the `.env` file private and do not commit database credentials to Git.

### Install Mongoose
Run the following command in the VS Code terminal:

```powershell
npm install mongoose
```

### Connect the API to MongoDB
Enter the following prompt in the Claude Code panel:

```text
Connect this API to MongoDB using Mongoose. Read the connection string from MONGODB_URI in .env. In server.js, connect to the database first and start the server only after it connects, logging "Connected to MongoDB". Create models/Book.js with a schema: title and author are required, status must be one of To Read, Reading or Finished (default To Read), and add timestamps.
```

### Update the Book Controller to Use MongoDB
Enter the following prompt in the Claude Code panel:

```text
Update controllers/booksController.js to use the Book model instead of the array. If Mongoose rejects the data, return 400 with the error message. If the id isn't valid or no book is found, return 404.
```

### Run the Book Tracker API
```powershell
npm run dev
```

### Test the MongoDB API Using Thunder Client
Open **Thunder Client > New Request** and send the following requests to `http://localhost:3000/api/books`.

**Create a valid book — POST**

```json
{
  "title": "Dracula",
  "author": "Bram Stoker",
  "status": "Reading"
}
```

**Test schema validation — POST**

```json
{
  "author": "Mary Shelley",
  "status": "Done"
}
```

**Retrieve saved books — GET**

```text
http://localhost:3000/api/books
```
