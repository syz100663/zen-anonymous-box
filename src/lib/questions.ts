import "server-only";

import { getSupabaseAdmin } from "@/lib/supabase";
import type { Question } from "@/types/question";

const QUESTION_COLUMNS = "id, content, reply, is_public, created_at";

export async function getAllQuestions() {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("questions")
    .select(QUESTION_COLUMNS)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as Question[];
}

export async function getPublicQuestions() {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("questions")
    .select(QUESTION_COLUMNS)
    .eq("is_public", true)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as Question[];
}
