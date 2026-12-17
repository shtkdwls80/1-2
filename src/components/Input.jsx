// props: label, error → 에러가 있으면 입력칸 아래에 메시지가 표시된다.
export default function Input({ label, error, id, ...rest }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input id={id} className={error ? "invalid" : ""} {...rest} />
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}
