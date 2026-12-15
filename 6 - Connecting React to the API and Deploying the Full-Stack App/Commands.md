
### Prepare the GitHub Repositories

1. Open `C:\book-tracker-api` and `C:\book-tracker-react` in VS Code.
2. Ensure both projects contain a `.gitignore` file with the following entries:

```gitignore
node_modules
.env
```

3. Push both projects to separate GitHub repositories:
   - `book-tracker-api`
   - `book-tracker-react`

### Create Free Render and Vercel Accounts

1. Visit [https://render.com](https://render.com) and create a free account.
2. Sign in to Render using GitHub.
3. Visit [https://vercel.com](https://vercel.com) and create a free account.
4. Sign in to Vercel using GitHub.

### Configure MongoDB Atlas Network Access

1. Sign in to [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Navigate to **Network Access**.
3. Add the following IP address:

```text
0.0.0.0/0
```

4. Save the changes.

**Note:** This setting allows connections from any IP address. Use it only for the course deployment and restrict access afterward where possible.

### Prepare the VS Code Projects

1. Open `C:\book-tracker-api` in one VS Code window.
2. Open `C:\book-tracker-react` in another VS Code window.
3. Keep Claude Code in **Manual** mode in both windows.

### Install CORS in the API Project

Open the terminal in `C:\book-tracker-api` and run:

```powershell
npm install cors
```

### Configure the API Environment Variable

Add the following line to `C:\book-tracker-api\.env`:

```dotenv
CLIENT_URL=http://localhost:5173
```

### Configure CORS with Claude Code

Enter the following prompt in the API project's Claude Code panel:

```text
Add CORS to server.js using the cors package. Only allow requests from the origin in CLIENT_URL in .env. Also add a start script to package.json that runs node server.js.
```

### Configure the React API URL

Create `C:\book-tracker-react\.env` and add:

```dotenv
VITE_API_URL=http://localhost:3000
```

### Connect React to the REST API with Claude Code

Enter the following prompt in the React project's Claude Code panel:

```text
Update App.jsx to load the books from the API instead of the array. Read the API address from VITE_API_URL in .env and fetch from /api/books when the page loads. Show "Loading books..." while waiting and "Could not load books. Please try again later." if the request fails. The books from the database use _id, so use book._id as the key in BookList.
```

### Start the API and React Applications

Run the following command in each project's terminal:

```powershell
npm run dev
```

### Push the Updated Projects to GitHub

Run these commands separately in both project folders:

```powershell
git add .
git commit -m "Connect front end and API"
git push
```

### Configure the Render Deployment

1. In Render, select **+ New > Web Service**.
2. Connect the `book-tracker-api` GitHub repository.
3. Select the **Free** plan.
4. Configure the following commands:

**Build Command**
```text
npm install
```

**Start Command**
```text
npm start
```

5. Add the environment variables:
   - `MONGODB_URI` — MongoDB Atlas connection string.
   - `CLIENT_URL` — `http://localhost:5173` initially.
6. Select **Deploy** and copy the Render service URL.

### Configure the Vercel Deployment

1. In Vercel, select **Add New > Project**.
2. Import the `book-tracker-react` GitHub repository.
3. Add the following environment variable:

```dotenv
VITE_API_URL=https://<your-api>.onrender.com
```

4. Select **Deploy** and copy the Vercel application URL.

### Update the API's Allowed Origin

In **Render > API Service > Environment**, update `CLIENT_URL`:

```dotenv
CLIENT_URL=https://<your-app>.vercel.app
```

Save the changes to redeploy the API.
