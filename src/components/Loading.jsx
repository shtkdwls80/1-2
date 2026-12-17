// 모든 페이지가 같은 로딩 UI를 쓴다.
export default function Loading({ message = "불러오는 중..." }) {
  return (
    <div className="state-box" role="status">
      <div className="spinner" />
      <p>{message}</p>
    </div>
  );
}
