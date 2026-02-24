import { Book } from "../Book";

export function Bookshelf({ title, books, onShelfChange }) {
  return (
    <div className="bookshelf">
      <h2 className="bookshelf-title">{title}</h2>

      <div className="bookshelf-books">
        <ol className="books-grid">
          {books.map((book) => (
            <Book
              key={book.id}
              book={book}
              shelf={book.shelf || "none"}
              onShelfChange={onShelfChange}
            />
          ))}
        </ol>
      </div>
    </div>
  );
}
