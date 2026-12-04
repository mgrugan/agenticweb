# Hoops Nightly

Live NBA data: scores, TV channels, standings, injuries, player stats and open datasets.

Hosted MCP server `https://hoopsnightly.com/mcp`, listed in the official MCP registry as `com.hoopsnightly/hoops-nightly`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **NBA standings** (`data.hoops_nightly_get_standings.get`): Current NBA standings for the season: rank, wins-losses, win %, games back, streak, last 10, home and road records. Optional conference filter (East or West). Use for 'standings', 'who leads the West', 'playoff picture', 'X's record'.
- **NBA scores by date** (`data.hoops_nightly_get_scores.get`): All NBA games on a date (Eastern Time) with status (scheduled with tip-off ET/PT, live with clock, final), score, TV channels, top scorers and the link to each game page (recap and box score). Default: today in ET.
- **NBA injury report** (`data.hoops_nightly_get_injuries.get`): Current NBA injury report: every listed player with status (Out, Doubtful, Questionable, Day-To-Day), injury and estimated return. Optional team filter and status filter. Checked every 15 minutes.
- **Hoops Nightly open datasets** (`data.hoops_nightly_list_open_datasets.get`): List Hoops Nightly's original NBA datasets, free under CC BY 4.0 (on/off net rating, injury impact, injury wave, rest and travel, defense vs position, simulator odds, coaches, contracts value, milestones, trade-rumor ledger and more): name, what it measures, coverage, data-as-of time, page and JSON link. Use get_open_dataset to read one.
- **Read a Hoops Nightly open dataset** (`data.hoops_nightly_get_open_dataset.get`): Read one Hoops Nightly CC BY 4.0 dataset (same content as /api/open?part=...). Long lists are paged with offset and limit; the reply says how many rows exist. Parts: injury-wave, defense-vs-position, on-off, margin, rest-and-travel, injury-impact, ledger, milestones, simulator, coaches, contracts, press.
