# MakeDrama (no sign-in)

Free tools to plan short drama series: genre guide, episode outline, filming cost. No sign-in.

Hosted MCP server `https://makedrama.ai/api/open/mcp`, listed in the official MCP registry as `ai.makedrama/makedrama-open`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Genre and format guide for short dramas** (`tools.makedrama_open_genre_and_format_guide.get`): Use when someone wants to write a short drama, a vertical series, a mini-series or a web series and needs the format and genres first. Returns how a MakeDrama short drama series is built (vertical 9:16, episode length, quality tiers) and, for each genre, the usual premise, opening hook and cliffhanger. Free, no sign-in.
- **Estimate the cost of filming an episode** (`tools.makedrama_open_estimate_episode_cost.get`): Use when someone asks what an episode, a short drama or a whole series costs to film. Estimates the MakeDrama credits: video clips plus storyboard pictures, by quality tier, clip length and picture size (720p or 1080p). An estimate from the public price table; the real quote is shown before anything is charged. Free, no sign-in.
- **Save and film this drama on MakeDrama** (`tools.makedrama_open_start_in_makedrama.get`): Use when the user wants to keep their series idea or film it. Returns the link where they sign in (free) to save a series and film it. Nothing is created by this call.
