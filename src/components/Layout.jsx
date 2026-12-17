import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
  const cls = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");
  return (
    <>
      <header className="header">
        <NavLink to="/" className="logo">📚 독서 기록장</NavLink>
        <nav>
          <NavLink to="/books" end className={cls}>목록</NavLink>
          <NavLink to="/books/new" className={cls}>새 기록</NavLink>
          <NavLink to="/about" className={cls}>소개</NavLink>
        </nav>
      </header>
      <main className="container">
        <Outlet />
      </main>
    </>
  );
}
