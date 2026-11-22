# Taslia Games data (Firebase Hosting, project `taslia-games`)

Free Spark plan, no billing. Every game has its own folder: `public/games/<gameId>/`.

- `games/colorhex/levels/index.json` — manifest the game reads on launch (cached 5 min).
  `{ "game", "version", "packs": [ { "id", "file", "version", "minApp" } ] }`
- `games/colorhex/levels/pack-NNN.json` — level packs. Cached forever: never edit a published pack,
  publish a new file name (pack-001-v2.json) and point the manifest at it.

Sign then publish (from this folder):
`python ../../ColorHex-U6/Tools/levels/sign.py colorhex` then `firebase deploy --only hosting`
(the signing key is in D:\Work\Taslia\keys, never in a repo)
Live at: https://taslia-games.web.app/games/colorhex/levels/index.json
