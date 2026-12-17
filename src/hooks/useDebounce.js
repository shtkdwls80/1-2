import { useEffect, useState } from "react";

// 검색어 입력마다 요청이 나가지 않도록 잠깐 기다렸다가 값을 반영한다.
export default function useDebounce(value, delay = 400) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}
