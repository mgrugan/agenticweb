# AI Scope

Free AI model endpoints and the catch in each: limits, data use, card required, live status.

Hosted MCP server `https://aiscope.app/mcp`, listed in the official MCP registry as `app.aiscope/free-models`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find free AI endpoints** (`data.free_models_find_free_endpoints.search`): Free AI models on gateways (OpenRouter, Kilo Code and others) and free tiers of AI products, with the catch, limits and the time of the last check. Best first: callable by API, working and without a catch. A free tier may carry conflicts (fields of its terms that contradict each other and whether a rule resolved them) and pending_change (its terms page changed and the new terms are being checked; verified_at is when the shown terms were last confirmed).
- **List AI Scope events** (`data.free_models_list_events.get`): What changed: new models, free access opened or closed, price moves (or only price drops), stealth models and retirements — newest first.
- **Get changes since the last check** (`data.free_models_get_changes.get`): Events and corrections in the order AI Scope detected them, each with a stable id, the old and new values and the time. Start with since (ISO time), then pass back next_cursor: the same cursor returns the same items, nothing is lost or repeated between pages.
- **Solve: three options for a task** (`data.free_models_solve.get`): Three AI options for a task and limits, picked by rules over AI Scope data (no language model): the best by the LMArena text rating, the cheapest one within 40 rating points of it, and the best free one that answered our own request within a day and passed the task checks on that gateway. Media tasks return the cheapest prices confirmed on the gateway page; local returns models that fit the memory. Each option carries its checks, the catch and links.
