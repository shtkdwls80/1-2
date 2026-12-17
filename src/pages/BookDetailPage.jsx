import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import useBook from "../hooks/useBook.js";
import { deleteBook } from "../lib/booksApi.js";
import Loading from "../components/Loading.jsx";
import ErrorState from "../components/ErrorState.jsx";
import Button from "../components/Button.jsx";
import Notice from "../components/Notice.jsx";
import RatingStars from "../components/RatingStars.jsx";

export default function BookDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { book, loading, error, reload } = useBook(id);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  async function handleDelete() {
    if (!window.confirm("정말 삭제할까요?")) return;
    setDeleting(true);
    setDeleteError("");
    try {
      await deleteBook(id);
      navigate("/books", { state: { notice: "기록을 삭제했습니다." } });
    } catch (e) {
      setDeleteError(`삭제에 실패했습니다. (${e.message})`);
      setDeleting(false);
    }
  }

  if (loading) return <Loading />;
  if (error) return <ErrorState detail={error} onRetry={reload} />;
  if (!book) return <ErrorState message="해당 기록을 찾을 수 없습니다." />;

  return (
    <article>
      <Notice type="error" message={deleteError} />
      <h2>{book.title}</h2>
      <p className="muted">{book.author} · {new Date(book.created_at).toLocaleDateString("ko-KR")}</p>
      <RatingStars value={book.rating} />
      <p className="content">{book.content}</p>
      <div className="row">
        <Link className="btn btn-ghost" to="/books">목록</Link>
        <Link className="btn btn-primary" to={`/books/${book.id}/edit`}>수정</Link>
        <Button variant="danger" loading={deleting} onClick={handleDelete}>삭제</Button>
      </div>
    </article>
  );
}
