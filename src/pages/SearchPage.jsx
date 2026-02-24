import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import * as BooksAPI from "../BooksAPI";
import { Book } from "../components/Book";

export function SearchPage({ shelfByBookId, onShelfChange }) {
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [searchError, setSearchError] = useState(false);

  const trimmedQuery = query.trim();

  useEffect(() => {
    if (!trimmedQuery) {
      const id = setTimeout(() => {
        setSearchResults([]);
        setSearchError(false);
      }, 0);
      return () => clearTimeout(id);
    }

    let cancelled = false;

    BooksAPI.search(trimmedQuery, 20)
      .then((books) => {
        if (cancelled) return;
        setSearchResults(Array.isArray(books) ? books : []);
        setSearchError(!Array.isArray(books) || books.length === 0);
      })
      .catch(() => {
        if (!cancelled) {
          setSearchResults([]);
          setSearchError(true);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [trimmedQuery]);

  const resultsWithShelf = useMemo(() => {
    return searchResults.map((book) => ({
      ...book,
      shelf: shelfByBookId[book.id] || "none",
    }));
  }, [searchResults, shelfByBookId]);

  return (
    <div className="search-books">
      <div className="search-books-bar">
        <Link className="close-search" to="/">
          Close
        </Link>
        <div className="search-books-input-wrapper">
          <input
            type="text"
            placeholder="Search by title, author, or ISBN"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
        </div>
      </div>

      <div className="search-books-results">
        {searchError && trimmedQuery && (
          <p className="search-error">No books found. Try a different query.</p>
        )}
        <ol className="books-grid">
          {resultsWithShelf.map((book) => (
            <Book
              key={book.id}
              book={book}
              shelf={book.shelf}
              onShelfChange={onShelfChange}
            />
          ))}
        </ol>
      </div>
    </div>
  );
}
