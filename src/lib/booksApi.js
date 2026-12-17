import { supabase } from "./supabase.js";

// 모든 함수는 실패 시 Error를 throw → 호출한 쪽(훅/페이지)에서 error 상태로 처리한다.
function unwrap({ data, error }) {
  if (error) throw new Error(error.message);
  return data;
}

export async function fetchBooks({ keyword = "", sort = "latest" } = {}) {
  let query = supabase.from("books").select("*");
  if (keyword.trim()) {
    const k = keyword.trim().replace(/[,%()]/g, " ");
    query = query.or(`title.ilike.%${k}%,author.ilike.%${k}%`);
  }
  if (sort === "rating") query = query.order("rating", { ascending: false });
  else query = query.order("created_at", { ascending: false });
  return unwrap(await query);
}

export async function fetchBook(id) {
  return unwrap(await supabase.from("books").select("*").eq("id", id).single());
}

export async function createBook(values) {
  return unwrap(await supabase.from("books").insert(values).select().single());
}

export async function updateBook(id, values) {
  return unwrap(await supabase.from("books").update(values).eq("id", id).select().single());
}

export async function deleteBook(id) {
  return unwrap(await supabase.from("books").delete().eq("id", id));
}
