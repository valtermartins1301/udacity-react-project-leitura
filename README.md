# MyReads – Book Tracking App

A React application for organizing books into three shelves: **Currently Reading**, **Want to Read**, and **Read**. You can search for books and move them between shelves; data is persisted via the backend API.

## Installation and launch

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the application**
   ```bash
   npm start
   ```
   The app will open in the browser ([http://localhost:5173](http://localhost:5173)).

## Project structure

- **Main page (`/`)** – Lists three bookshelves and lets you move books between them.
- **Search page (`/search`)** – Search by title, author, or ISBN and add books to a shelf from the results.
- Routing is done with **React Router**; shelf state is kept in the root component and shared with the search page.

## Tech stack

- React 19
- React Router DOM
- Vite
- Udacity Books API (backend)
