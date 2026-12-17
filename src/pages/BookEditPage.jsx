import { useNavigate, useParams } from "react-router-dom";
import useBook from "../hooks/useBook.js";
import { updateBook } from "../lib/booksApi.js";
import BookForm from "../components/BookForm.jsx";
import Loading from "../components/Loading.jsx";
import ErrorState from "../components/ErrorState.jsx";

export default function BookEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { book, loading, error, reload } = useBook(id);

  async function handleSubmit(values) {
    await updateBook(id, values);
    navigate("/books", { state: { notice: "기록을 수정했습니다." } });
  }

  if (loading) return <Loading />;
  if (error) return <ErrorState detail={error} onRetry={reload} />;

  return (
    <section>
      <h2>기록 수정</h2>
      <BookForm
        initialValues={{ title: book.title, author: book.author, rating: book.rating, content: book.content }}
        submitLabel="수정 완료"
        onSubmit={handleSubmit}
      />
    </section>
  );
}
