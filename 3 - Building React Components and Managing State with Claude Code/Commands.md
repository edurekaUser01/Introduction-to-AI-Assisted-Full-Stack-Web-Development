
### Install Node.js
1. Visit [https://nodejs.org](https://nodejs.org).
2. Download and install the **LTS version** of Node.js.
3. Open a new terminal and verify the installation:

```powershell
node --version
```

The installed version should be **v22 or later**.

### Configure Claude Code
1. Open **VS Code**.
2. Open the **Claude Code** panel.
3. Keep Claude Code in **Manual** mode so that file changes require approval.

### Prepare the VS Code Terminal
1. Open a terminal in VS Code.
2. Navigate to the `C:\` directory:

```powershell
cd C:\
```

### Create the React Project
```powershell
npm create vite@latest book-tracker-react -- --template react --no-interactive
```

### Install the React Project Dependencies
Open `C:\book-tracker-react` in VS Code and run:

```powershell
npm install
```

### Generate the CLAUDE.md Project Rules
Enter the following prompt in the Claude Code panel:

```text
Create a CLAUDE.md file with these rules for this project: use function components only, never class components; put each component in its own file in src/components; use useState for data that changes; give every item in a list a key from its id, never the array index; keep the styling simple.
```

### Generate the React Components
Enter the following prompt in the Claude Code panel:

```text
Replace the starter content in src/App.jsx with a Book Tracker app. Store four books in an array in App, each with an id, title, author and status. Create a BookCard component that shows one book's details from its props, and a BookList component that shows a list of BookCards. Add a search box labelled "Search books" that uses useState to show only the books whose title matches. Replace App.css and index.css with simple styles: a light background and each book in a white box with a light border.
```

### Run the React Application
```powershell
npm run dev
```
