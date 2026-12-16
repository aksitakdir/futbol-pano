import { NextResponse } from "next/server";
import { resolvePlayer } from "@/lib/player-resolver";

/**
 * GET /api/players/resolve?name=Erling+Haaland
 *
 * The player's EA FC card (lib/player-resolver.ts), or 404 when EA has not rated him.
 */
export async function GET(req: Request) {
  const params = new URL(req.url).searchParams;
  const name = params.get("name");
  if (!name?.trim()) {
    return NextResponse.json({ error: "Missing 'name' parameter" }, { status: 400 });
  }

  try {
    const card = await resolvePlayer(name);
    if (!card) {
      return NextResponse.json(
        { error: "No EA FC rating for this player", name: name.trim() },
        { status: 404 },
      );
    }
    return NextResponse.json(card);
  } catch (err) {
    console.error("[players/resolve] Error:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
