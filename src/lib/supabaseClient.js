import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// If env vars aren't set (e.g. running locally without a .env yet), we still
// export a client so the app doesn't crash — submissions will just fail
// gracefully and the app falls back to local-only behavior.
export const supabase =
  supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;

export async function saveQuizResponse(answers, genre) {
  if (!supabase) {
    console.warn("Supabase not configured — response not saved.");
    return { error: "not_configured" };
  }
  const { error } = await supabase.from("quiz_responses").insert([
    {
      fast_paced: answers.fastPaced,
      story: answers.story,
      team_play: answers.teamPlay,
      competition: answers.competition,
      strategy: answers.strategy,
      genre,
    },
  ]);
  if (error) console.error("Error saving quiz response:", error);
  return { error };
}
