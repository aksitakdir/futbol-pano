/**
 * Player search for the admin panel (Player Card block, Player List, etc.): EA's
 * rated players only. Ratings the site once derived itself (player_cache) are not
 * offered, so a writer cannot put one on a card: see lib/player-resolver.ts.
 */
import { supabase } from "@/lib/supabase";
import { resolvePlayer } from "@/lib/player-resolver";

export type PlayerSearchResult = {
  name: string;
  overall: number | null;
  position: string | null;
  club: string | null;
  league?: string | null;
  nationality?: string | null;
  age?: number | null;
  pace?: number | null;
  shooting?: number | null;
  passing?: number | null;
  dribbling?: number | null;
  defending?: number | null;
  physical?: number | null;
  photo_url?: string | null;
};

const COLS =
  "name,overall,position,club,league,nationality,age,pace,shooting,passing,dribbling,defending,physical,photo_url";

/** Players whose name contains the query, highest rated first. */
export async function searchPlayers(
  query: string,
  opts?: {
    /** Columns to select (default: full set for admin) */
    select?: string;
    limit?: number;
  },
): Promise<PlayerSearchResult[]> {
  const q = query.trim();
  if (q.length < 2) return [];

  const limit = opts?.limit ?? 8;
  const { data } = await supabase
    .from("fc_players")
    .select(opts?.select ?? COLS)
    .ilike("name", `%${q}%`)
    .order("overall", { ascending: false })
    .limit(limit);

  const seen = new Set<string>();
  return ((data ?? []) as unknown as PlayerSearchResult[]).filter((p) => {
    const key = p.name.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/**
 * When searchPlayers finds nothing: the same name written another way ("Junior Kroupi"
 * for "Eli Junior Kroupi"), through the matcher the cards use. Null when EA has not
 * rated the player.
 */
export async function resolveAndSearch(name: string): Promise<PlayerSearchResult | null> {
  const card = await resolvePlayer(name);
  return card ? { ...card, age: Number(card.age) || null, photo_url: card.photo_url ?? null } : null;
}
