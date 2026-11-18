"use client";
import { useEffect, useState } from "react";
import { getGame, type Game } from "@/lib/games";

// Slug from the URL: games added after the last build are served by the "_" page via a Hosting rewrite.
const slugFromPath = () => location.pathname.split("/").filter(Boolean)[2] ?? "";

/** Returns the game (undefined while loading, null if missing), refreshed live from Firestore. */
export function useGame(initial: Game | null) {
  const [game, setGame] = useState<Game | null | undefined>(initial ?? undefined);
  useEffect(() => { getGame(slugFromPath()).then((g) => setGame(g ?? initial)); }, [initial]);
  return game;
}
