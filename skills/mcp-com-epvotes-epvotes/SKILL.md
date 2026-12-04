# EP Votes

European Parliament roll-call votes, MEP records and dossiers from official records.

Hosted MCP server `https://epvotes.com/mcp`, listed in the official MCP registry as `com.epvotes/epvotes`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the Parliament** (`tools.epvotes_search_parliament.search`): Use this when you need to find a European Parliament dossier (legislative or non-legislative procedure), an MEP, a committee, a political group or an EP document by name, topic or reference, and you do not know its id yet. Returns up to 15 matching records with their ids and epvotes.com urls; pass an id to get_dossier or get_mep next. Matches words in titles and names (e.g. "digital euro", "Metsola", "ECON", "2023/0212(COD)"). Do not use it for votes of a day; use list_votes.
- **List plenary votes** (`tools.epvotes_list_votes.get`): Use this when the user asks what the European Parliament voted on a sitting day, this week, between two dates or on a subject, e.g. "what did Parliament vote today" or "votes on Ukraine in October". Without arguments it returns the latest sitting day; with only a query it searches the last 92 days. Votes are grouped by agenda item; each item has its deciding (final) vote with result and totals and the ids of its other votes for get_vote. Lists at most 40 items.
- **List coming plenary and committee votes** (`tools.epvotes_list_upcoming_votes.get`): Use this when the user asks what the European Parliament or a committee will vote on soon, e.g. "what is on the plenary agenda next week" or "which committee votes are planned on 11 November". Returns the plenary and committee votes from today for up to 14 days, soonest first, each with date, time (Brussels), body (PLEN or committee code), procedure reference, title, a state and an epvotes.com url. The state is "not held yet", "scheduled time passed, result not published" or "result published" (with the result). An agenda is a plan that can change until the day: a vote counts as held only when
