# Antevo Executive Brief

Market and world intelligence — the daily editorial read, risk radar and dated archive.

Hosted MCP server `https://api.antevo.ch/mcp/executive/mcp`, listed in the official MCP registry as `ch.antevo/executive`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List capabilities** (`tools.executive_list_capabilities.get`): What the Antevo Executive connector exposes. No account required.
- **Get executive brief** (`tools.executive_get_executive_brief.get`): The Antevo Executive Brief — today's editorial read on markets and world events: the hero takeaway, the regime, the themes that matter, key risks and a market snapshot. Pass as_of (YYYY-MM-DD) to retrieve the brief as it was published on a past date. scope: 'retail' or 'institutional'. The full brief is large; pass `sections` (comma-separated) to fetch only what you need — e.g. 'hero,regime,what_matters' for a quick read, 'signal' for the probability layer, or 'plain_language' for the desk's own jargon-free rendering (headline, decode, signal_read, theme_reads).
- **List executive notes** (`tools.executive_list_executive_notes.get`): The archive of past Executive Briefs, newest first — each with its date, title, subtitle and hero line: what has been covered, the date of a story, and how a theme developed over time.
- **Executive Desk** (`tools.executive_get_executive_desk.get`): The longer-form desk read for today — analysis and research notes.
- **Get market snapshot** (`tools.executive_get_market_snapshot.get`): Where markets stand right now — indices, FX, commodities, crypto.
- **Get indices** (`tools.executive_get_indices.get`): Major indices with recent history — use days_back (1..365, default 30) to see how markets have moved over a period.
