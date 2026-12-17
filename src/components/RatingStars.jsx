// props: value(1~5) → 별 개수가 달라진다.
export default function RatingStars({ value = 0 }) {
  return (
    <span className="stars" aria-label={`별점 ${value}점`}>
      {"★".repeat(value)}
      <span className="dim">{"★".repeat(5 - value)}</span>
    </span>
  );
}
