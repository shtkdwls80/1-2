import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <section className="hero">
      <h1>읽은 책을 기록해 보세요</h1>
      <p className="muted">제목, 저자, 별점, 감상을 남기고 언제든 다시 꺼내 볼 수 있어요.</p>
      <div className="row">
        <Link className="btn btn-primary" to="/books">내 기록 보기</Link>
        <Link className="btn btn-ghost" to="/books/new">새 기록 쓰기</Link>
      </div>
    </section>
  );
}
