import { useCallback, useEffect, useState } from "react";
import { fetchBooks } from "../lib/booksApi.js";

// 목록 조회 커스텀 훅. keyword/sort가 바뀔 때마다 useEffect가 다시 실행된다.
export default function useBooks({ keyword, sort }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setBooks(await fetchBooks({ keyword, sort }));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [keyword, sort]);

  useEffect(() => {
    load();
  }, [load]);

  return { books, loading, error, reload: load };
}
