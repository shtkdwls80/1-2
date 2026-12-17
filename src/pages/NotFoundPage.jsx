import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="state-box">
      <h2>404</h2>
      <p>페이지를 찾을 수 없습니다.</p>
      <Link className="btn btn-primary" to="/">홈으로</Link>
    </div>
  );
}
