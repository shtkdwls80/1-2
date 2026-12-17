import { useState } from "react";
import { useLocation } from "react-router-dom";
import useBooks from "../hooks/useBooks.js";
import useDebounce from "../hooks/useDebounce.js";
import SearchBar from "../components/SearchBar.jsx";
import BookList from "../components/BookList.jsx";
import Loading from "../components/Loading.jsx";
import ErrorState from "../components/ErrorState.jsx";
import EmptyState from "../components/EmptyState.jsx";
import Notice from "../components/Notice.jsx";

export default function BookListPage() {
  const location = useLocation();
  const notice = location.state?.notice; // 저장/삭제 후 이동해 올 때 전달된 알림

  // 필터 상태는 페이지가 갖고(상태 끌어올리기), SearchBar에는 props로 내려준다.
  const [keyword, setKeyword] = useState("");
  const [sort, setSort] = useState("latest");
  const debouncedKeyword = useDebounce(keyword);

  const { books, loading, error, reload } = useBooks({ keyword: debouncedKeyword, sort });

  return (
    <section>
      <h2>내 독서 기록</h2>
      <Notice message={notice} />
      <SearchBar keyword={keyword} onKeywordChange={setKeyword} sort={sort} onSortChange={setSort} />

      {loading && <Loading />}
      {!loading && error && <ErrorState detail={error} onRetry={reload} />}
      {!loading && !error && books.length === 0 && (
        <EmptyState actionTo="/books/new" actionLabel="첫 기록 쓰기" />
      )}
      {!loading && !error && books.length > 0 && <BookList books={books} />}
    </section>
  );
}
