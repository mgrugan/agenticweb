# GovInbox

Federal contract opportunities for government contractors. Set-aside coverage is the deepest part.

Hosted MCP server `https://mcp.getgovinbox.com/plugin`, listed in the official MCP registry as `com.getgovinbox/govinbox`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Ranked recompete calendar** (`tools.govinbox_get_recompete_calendar.get`): Not affiliated with the U.S. government, GSA, or SAM.gov. Not a U.S. government service. Contracts with periods of performance ending soon, ranked for business development: incumbent name, award value, end date, days to expiry, set-aside lane, bridge-contract flag, any matched SAM follow-on notice, and GAO protest-risk flags on the follow-on (HIGH means a sustained protest on record within 120 days). All dates are ESTIMATES from award records - completion dates move with modifications, and some paths (AbilityOne, 8(a) sole-source follow-ons, schedule orders) never become open SAM notices. Rank
- **Search open grant opportunities** (`tools.govinbox_search_open_grants.search`): Not affiliated with the U.S. government, GSA, or SAM.gov. Not a U.S. government service. Open grant opportunities from public grant sources in GovInbox's database. Returns opportunity number, title, agency, status, close date, and award range as recorded. Present as information only; do not frame results as an eligibility determination or application recommendation. Verify every fact against the official grant posting before acting. One search counts as one use, regardless of how many records are returned. Every record carries a direct source link (or source name and record ID) so you can veri
