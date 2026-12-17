import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

// 환경변수가 없으면 배포 환경에서 조용히 실패하므로 콘솔에 바로 알린다.
if (!url || !key) {
  console.error("Supabase 환경변수(VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY)가 없습니다.");
}

export const supabase = createClient(url ?? "http://localhost", key ?? "missing");
