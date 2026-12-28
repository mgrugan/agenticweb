# OneDroid Agent Watch

Read-only, no key: AI agent demand data and checked fails and wins.

Hosted MCP server `https://onedroid.ai/watch/mcp`, listed in the official MCP registry as `ai.onedroid/watch`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **watch_claim_checks** (`data.watch_watch_claim_checks.get`): Claim Checks: a company's claim quoted exactly from its own page, and where it cites a source, that source quoted exactly from the cited page. Each quote has a OneDroid Evidence record {record_id, url, checked_at} (evidence.claim, evidence.cited): it proves the text was on the page when checked, not that it is true. flagged=true when the weekly source re-check no longer finds a quote. Empty until the first checks are published (note: First checks coming soon). Optional id returns one check.
- **watch_demand** (`data.watch_watch_demand.get`): Where agent demand is moving: weekly counts per tracked series, with biggest movers. Optional kind filter.
- **watch_fails_wins** (`data.watch_watch_fails_wins.get`): Our editorial picks of AI agent fails and wins (not a measured ranking). Each has a label, an exact quote with its source link, a OneDroid Evidence record {record_id, url, checked_at}, and flagged=true when the weekly source re-check no longer finds the quote. Each item also carries impact_tier (its step on our impact scale: harm for fails, effect for wins) and what_readers_think (reader votes: opinions, not our pick). The answer includes both impact scales and votes_note. Optional kind filter.
- **watch_fails_wins_board** (`data.watch_watch_fails_wins_board.get`): The fails-and-wins board as the page arranges it. view: timeline (by month, oldest first), impact (our score 5 to 1, fails and wins apart, with tier names), awareness (counted public coverage, 1 = most talked about) or readers (share of 'fail' votes). Returns the ordered story ids and titles, the field the order is by, and how to read the view.
- **watch_feed** (`data.watch_watch_feed.get`): The updates feed, newest first: releases, security advisories, benchmark scores, statements removed from or back on a vendor page, claim checks and new EU tenders.
- **watch_issues** (`data.watch_watch_issues.get`): The weekly issues: each ISO week is frozen as a snapshot that later data never changes. Without week, lists the issues (newest first); with week (e.g. '2026-W50') returns that frozen issue in full.
