import "./App.css";
import { useState, useEffect, useMemo } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import * as BooksAPI from "./BooksAPI";
import { Bookshelf } from "./components/Bookshelf";
import { SearchPage } from "./pages/SearchPage";

const SHELF_IDS = {
  currentlyReading: "Currently Reading",
  wantToRead: "Want to Read",
  read: "Read",
};

export function App() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    BooksAPI.getAll()
      .then((data) => setBooks(Array.isArray(data) ? data : []))
      .catch(() => setBooks([]));
  }, []);

  const booksByShelf = useMemo(() => {
    const byShelf = {
      currentlyReading: [],
      wantToRead: [],
      read: [],
    };
    books.forEach((book) => {
      const shelf = book.shelf;
      if (shelf && byShelf[shelf]) {
        byShelf[shelf].push(book);
      }
    });
    return byShelf;
  }, [books]);

  const shelfByBookId = useMemo(() => {
    const map = {};
    books.forEach((b) => {
      map[b.id] = b.shelf || "none";
    });
    return map;
  }, [books]);

  const handleShelfChange = (book, newShelf) => {
    BooksAPI.update(book, newShelf)
      .then(() => {
        setBooks((prev) => {
          const without = prev.filter((b) => b.id !== book.id);
          if (newShelf === "none") return without;
          return [...without, { ...book, shelf: newShelf }];
        });
      })
      .catch(() => {});
  };

  return (
    <BrowserRouter>
      <div className="app">
        <Routes>
          <Route
            path="/"
            element={
              <div className="list-books">
                <div className="list-books-title">
                  <h1>MyReads</h1>
                </div>
                <div className="list-books-content">
                  <div>
                    <Bookshelf
                      title={SHELF_IDS.currentlyReading}
                      books={booksByShelf.currentlyReading}
                      onShelfChange={handleShelfChange}
                    />
                    <Bookshelf
                      title={SHELF_IDS.wantToRead}
                      books={booksByShelf.wantToRead}
                      onShelfChange={handleShelfChange}
                    />
                    <Bookshelf
                      title={SHELF_IDS.read}
                      books={booksByShelf.read}
                      onShelfChange={handleShelfChange}
                    />
                  </div>
                </div>
                <div className="open-search">
                  <Link to="/search">Add a book</Link>
                </div>
              </div>
            }
          />
          <Route
            path="/search"
            element={
              <SearchPage
                shelfByBookId={shelfByBookId}
                onShelfChange={handleShelfChange}
              />
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
