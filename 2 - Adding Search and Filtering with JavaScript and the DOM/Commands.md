
### Install the Live Server Extension
1. Open **VS Code**.
2. Navigate to **Extensions** using **Ctrl+Shift+X**.
3. Search for **Live Server** and install the extension.
4. Verify that the **Go Live** button appears in the VS Code status bar.

### Open the Project and Configure Claude Code
1. Open `C:\book-tracker` in VS Code.
2. Open the **Claude Code** panel.
3. Keep Claude Code in **Manual** mode so that file changes require approval.

### Update the HTML for Search and Filtering
Enter the following prompt in the Claude Code panel:

```text
Update index.html. Next to the search box, add a dropdown labelled "Filter by status" with the options All, To Read, Reading and Finished. Remove the four book cards and leave an empty container where they were. Below it, add a hidden message that says "No books found". Link a file called script.js at the end of the body.
```

### Generate JavaScript for Dynamic Book Filtering
Enter the following prompt in the Claude Code panel:

```text
Create script.js. Store six classic books in an array, each with a title, author and status. Show each book as a card in the empty container, using the same card class as before so the styles still apply. Use textContent, not innerHTML, to add the book details. When the user types in the search box or changes the dropdown, show only the books that match. If no books match, show the "No books found" message.
```
