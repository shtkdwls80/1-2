import { useCallback, useEffect, useState } from "react";
import { fetchBook } from "../lib/booksApi.js";

// 상세 조회 커스텀 훅. 라우트 파라미터 id가 바뀌면 다시 불러온다.
export default function useBook(id) {
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setBook(await fetchBook(id));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  return { book, loading, error, reload: load };
}
