// props: type(success/error), message. message가 없으면 아무것도 그리지 않는다.
export default function Notice({ type = "success", message }) {
  if (!message) return null;
  return <div className={`notice notice-${type}`}>{message}</div>;
}
