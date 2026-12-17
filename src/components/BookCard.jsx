import { Link } from "react-router-dom";
import Card from "./Card.jsx";
import RatingStars from "./RatingStars.jsx";

export default function BookCard({ book }) {
  return (
    <Link to={`/books/${book.id}`} className="card-link">
      <Card>
        <h3>{book.title}</h3>
        <p className="muted">{book.author}</p>
        <RatingStars value={book.rating} />
        <p className="excerpt">{book.content}</p>
      </Card>
    </Link>
  );
}
