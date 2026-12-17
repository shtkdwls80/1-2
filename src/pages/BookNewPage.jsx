import { useNavigate } from "react-router-dom";
import BookForm from "../components/BookForm.jsx";
import { createBook } from "../lib/booksApi.js";

export default function BookNewPage() {
  const navigate = useNavigate();

  async function handleSubmit(values) {
    const created = await createBook(values);
    navigate(`/books/${created.id}`);
  }

  return (
    <section>
      <h2>새 독서 기록</h2>
      <BookForm submitLabel="저장" onSubmit={handleSubmit} />
    </section>
  );
}
