import { getGames } from "@/lib/games";

// "_" is the fallback page for games added after the last build (see firebase.json rewrites).
export const gameParams = async () => [...(await getGames()).map((g) => ({ slug: g.slug })), { slug: "_" }];
