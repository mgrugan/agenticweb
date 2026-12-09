# Chess DNA

Chess ratings explained, an Elo calculator, and any Chess.com or Lichess player's recent games.

Hosted MCP server `https://mhmwmgesyguaphniiedp.supabase.co/functions/v1/chess-dna-mcp`, listed in the official MCP registry as `app.chessdna/chess-dna`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **What does a chess rating mean?** (`tools.chess_dna_rating_meaning.get`): Explains what a chess rating (Elo, Chess.com or Lichess) means: whether it is good, where it sits among online players, and a link to the full guide for that level. Use for questions like "is 1200 a good chess rating?"
- **Elo rating change calculator** (`tools.chess_dna_elo_change.get`): Calculates how many rating points a player wins or loses for a win, draw and loss against an opponent, using the Elo formula. Also returns the expected score.
