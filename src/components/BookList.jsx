import BookCard from "./BookCard.jsx";

export default function BookList({ books }) {
  return (
    <div className="grid">
      {books.map((b) => (
        <BookCard key={b.id} book={b} />
      ))}
    </div>
  );
}
