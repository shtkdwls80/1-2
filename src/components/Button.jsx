// props: variant(primary/danger/ghost), loading, disabled → 모양과 동작이 달라진다.
export default function Button({ children, variant = "primary", loading = false, disabled, ...rest }) {
  return (
    <button className={`btn btn-${variant}`} disabled={disabled || loading} {...rest}>
      {loading ? "처리 중..." : children}
    </button>
  );
}
