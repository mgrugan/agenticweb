# Akashic (1892–2026)

Verified 1892–2026 U.S. election results, Candidate SAR, Census & 2026 FEC finance (17 tools).

Hosted MCP server `https://akashic.app/mcp`, listed in the official MCP registry as `app.akashic/elections`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Election Share Card Image** (`finance.elections_akashic_render_share_card.get`): Read-only stateless PNG share card preview (post, square, story, landscape; dark/light) with maps, KPIs, and optional signed /s/ URL across 14 card types.
- **Canvass & Certification Hurdle Ledger** (`finance.elections_akashic_canvass_ledger.get`): Audit uncalled contests, ballot overtake hurdles, RCV thresholds, December runoffs, recount-zone races, and 50-state certification status.
- **2026 Candidate +/− (House, Senate & Governor)** (`finance.elections_akashic_candidate_edge.get`): 2026 Ballot-Anchored Share Above Replacement (SAR), 90% CIs, co-ballot splits, 2018–2026 history, and GLS turnout across 960 nominees (pass office='all' or district='TX-09').
- **Candidate Career Profile (2018–2026)** (`finance.elections_akashic_candidate_profile.get`): Multi-cycle (2018–2026) federal & gubernatorial candidate career profiles, cross-office trajectories, SAR history, rematches, and 2026 turnout context across 5,181 dossiers.
