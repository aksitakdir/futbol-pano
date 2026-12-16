"use client";

import { useEffect, useState } from "react";
import { resolvePlayer } from "@/lib/player-resolver";
import { frozenRow } from "@/lib/card-snapshot";
import PlayerCard, { type PlayerCardData } from "./player-card";
import { useCardSnapshot } from "./card-snapshot-context";

/**
 * Self-contained hero player card — resolves the
 * player's EA FC rating (lib/player-resolver.ts), nothing when EA has none,
 * and renders a compact PlayerCard. Used in the hero area when
 * heroVariant === "player-cards" across all article categories.
 */
export default function HeroPlayerCard({ playerName }: { playerName: string }) {
  const [card, setCard] = useState<PlayerCardData | null>(null);
  const snapshot = useCardSnapshot();

  useEffect(() => {
    if (!playerName?.trim()) return;
    let cancelled = false;

    (async () => {
      // A frozen card is what this article showed when it was frozen
      // (lib/card-snapshot.ts); null means it had no fc_players card then.
      const frozen = frozenRow(snapshot, playerName);
      if (frozen) {
        if (!cancelled) setCard(frozenToCard(frozen));
        return;
      }
      // Frozen as "no EA card": the article was written without one, so show none.
      if (frozen === null) return;
      const result = await resolvePlayer(playerName);
      if (!cancelled && result) setCard(result);
    })();

    return () => { cancelled = true; };
  }, [playerName, snapshot]);

  if (!card) return null;

  return (
    <PlayerCard
      player={card}
      compact
      animated
      showScoutNote={false}
    />
  );
}

function frozenToCard(row: NonNullable<ReturnType<typeof frozenRow>>): PlayerCardData {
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
    photo_url: row.photo_url ?? undefined,
  };
}
