function bookDisplay(book) {
  const image =
    book.imageLinks?.thumbnail ||
    book.imageLinks?.smallThumbnail ||
    book.image ||
    "";
  const authors = Array.isArray(book.authors)
    ? book.authors.join(", ")
    : book.authors || "";
  return {
    ...book,
    image: image.replace(/^http:\/\//, "https://"),
    authors,
  };
}

export function Book({ book: rawBook, shelf = "none", onShelfChange }) {
  const book = bookDisplay(rawBook);
  const { id, title, authors, image } = book;
  const height = rawBook.height ?? 193;

  const handleChange = (e) => {
    const newShelf = e.target.value;
    if (onShelfChange) onShelfChange(rawBook, newShelf);
  };

  return (
    <li>
      <div className="book" key={id}>
        <div className="book-top">
          <div
            className="book-cover"
            style={{
              width: 128,
              height,
              backgroundImage: image ? `url("${image}")` : "none",
            }}
          />
          <div className="book-shelf-changer">
            <select value={shelf} onChange={handleChange}>
              <option value="move" disabled>
                Move to...
              </option>
              <option value="currentlyReading">Currently Reading</option>
              <option value="wantToRead">Want to Read</option>
              <option value="read">Read</option>
              <option value="none">None</option>
            </select>
          </div>
        </div>
        <div className="book-title">{title}</div>
        <div className="book-authors">{authors}</div>
      </div>
    </li>
  );
}
