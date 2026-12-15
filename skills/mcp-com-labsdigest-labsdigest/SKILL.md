# LabsDigest

Find hands-on IT certification lab tracks, read exam facts, and make order links people open to pay.

Hosted MCP server `https://labsdigest.com/api/mcp/`, listed in the official MCP registry as `com.labsdigest/labsdigest`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search lab tracks** (`search.labsdigest_search_lab_tracks.search`): Find LabsDigest lab tracks (hands-on labs and performance-based questions for one IT certification exam) by certification name, exam code (e.g. SY0-801, N10-009, XK0-006), vendor, topic or job role. Returns each track's id, status, price and page.
- **List the plans** (`search.labsdigest_list_plans.get`): LabsDigest Lifetime Access (every track for one payment) and a single track, with their prices and what they cover; Lifetime Access with its order link.
