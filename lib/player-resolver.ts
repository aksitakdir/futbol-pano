/**
 * Player resolver: a written name → the player's EA FC card, or null.
 *
 * EA's own ratings (fc_players) are the only source of a number on a card. Until
 * 2026-12-16 a name EA had not rated fell through to player_cache, the BSD API and
 * API-Football, which derived an "overall" from a handful of match stats and showed it
 * in the same design as an EA card: Francesco Totti 68, Vinícius Jr. 67 (EA: 89), and
 * three Japanese players on numbers their own article said did not exist. 18 of the 35
 * stored rows had the same pace, 72. Do not add a derived rating back: no EA rating
 * means no number. The player_cache table is left in the database, unread by cards.
 */

import { supabase } from "./supabase";
import { lookupFcByName } from "./fc-name-match.mjs";
import type { PlayerCardData } from "@/app/components/player-card";

// ─── Types ───────────────────────────────────────────────────────

type FcPlayerRow = {
  name: string;
  overall: number;
  pace: number;
  shooting: number;
  passing: number;
  dribbling: number;
  defending: number;
  physical: number;
  position?: string;
  club?: string;
  league?: string;
  nationality?: string;
  age?: number;
  photo_url?: string;
};

// ─── fc_players (EA FC) ──────────────────────────────────────────

/**
 * Written name → fc_players row through the shared matcher (lib/fc-name-match.mjs):
 * the same name, or the only row that is clearly the same person ("Ayyub Bouaddi" →
 * "Ayyoub Bouaddi", "Junior Kroupi" → "Eli Junior Kroupi"). It no longer takes the
 * highest-rated substring namesake ("Gilberto Mora" → "Morata"). Throws on a query error.
 */
async function searchFcPlayers(name: string): Promise<PlayerCardData | null> {
  const hit = await lookupFcByName(supabase, name, {
    cols: "name,overall,pace,shooting,passing,dribbling,defending,physical,position,club,league,age,photo_url",
  });
  return hit?.row?.overall ? fcToCard(hit.row as FcPlayerRow) : null;
}

function fcToCard(row: FcPlayerRow): PlayerCardData {
  return {
    name: row.name,
    club: row.club ?? "",
    league: row.league ?? "",
    position: row.position ?? "",
    age: row.age ?? "",
    overall: row.overall,
    pace: row.pace ?? 0,
    shooting: row.shooting ?? 0,
    passing: row.passing ?? 0,
    dribbling: row.dribbling ?? 0,
    defending: row.defending ?? 0,
    physical: row.physical ?? 0,
    photo_url: row.photo_url,
  };
}

// ─── Main resolver ───────────────────────────────────────────────

/** The EA FC card for a written name; null when EA has not rated the player or the lookup fails. */
export async function resolvePlayer(name: string): Promise<PlayerCardData | null> {
  const trimmed = name.trim();
  if (!trimmed) return null;
  try {
    return await searchFcPlayers(trimmed);
  } catch (err) {
    // A failed request is not "no card": say so.
    console.warn("[player-resolver] fc_players lookup failed:", err);
    return null;
  }
}
