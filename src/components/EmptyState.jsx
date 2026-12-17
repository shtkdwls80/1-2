import { Link } from "react-router-dom";

export default function EmptyState({ message = "표시할 데이터가 없습니다.", actionLabel, actionTo }) {
  return (
    <div className="state-box">
      <p>{message}</p>
      {actionTo && <Link className="btn btn-primary" to={actionTo}>{actionLabel}</Link>}
    </div>
  );
}
