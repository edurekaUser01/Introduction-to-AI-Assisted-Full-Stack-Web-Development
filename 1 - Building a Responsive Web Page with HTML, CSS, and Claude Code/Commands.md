
### Install the Required Software
1. Install **Visual Studio Code** from [https://code.visualstudio.com](https://code.visualstudio.com).
2. Install **Google Chrome** from [https://www.google.com/chrome](https://www.google.com/chrome).

### Install and Set Up Claude Code
1. Open **VS Code**.
2. Navigate to **Extensions** using **Ctrl+Shift+X**.
3. Search for **Claude Code** and install the extension.
4. Open Claude Code and sign in with a Claude account.

### Create the Project Folder
1. Create a folder named `book-tracker` at the following location:

   ```text
   C:\book-tracker
   ```

2. In VS Code, select **File > Open Folder**.
3. Open `C:\book-tracker`.

### Configure Claude Code
Set Claude Code to **Manual** mode using the option at the bottom of the prompt box so that it asks for approval before saving files.

### Generate the HTML Page with Claude Code

Enter the following prompt in the Claude Code panel:

```text
Create a simple web page called index.html for a Book Tracker app. Add a header with a small book icon (images/book.svg) and the heading "Book Tracker", a search box labelled "Search books", four book cards showing the title, author and reading status, and a footer. Use simple semantic HTML and link a file called styles.css.
```

### Generate Responsive CSS with Claude Code

Enter the following prompt in the Claude Code panel:

```text
Create styles.css to give the page a clean, simple look: a light background, a readable font, and each book card in a white box with a light border. Use CSS Grid to show the cards in two columns on a computer and one column on a phone.
```