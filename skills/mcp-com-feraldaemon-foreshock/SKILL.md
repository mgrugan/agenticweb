# Foreshock

New US business bankruptcy petitions from court feeds: check company names, list by state.

Hosted MCP server `https://foreshock.feraldaemon.com/mcp`, listed in the official MCP registry as `com.feraldaemon/foreshock`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Recent business petitions** (`tools.foreshock_recent_petitions.get`): New bankruptcy petitions filed by or against companies, newest first, as recorded from the courts' public feeds. Narrow by `state`, by `court`, by `days` (1 to 30, default 7) and by `trade`: a fixed list of words in the debtor's name. A trade list is made by spelling and nothing else, so never say that a listed debtor is a company of that trade. Trade lists: trucking (Trucking and freight); restaurants (Restaurants and food service); construction (Construction and contracting); health-care (Health care); farms (Farms and ranches); wholesale (Wholesale and supply); manufacturing (Manufacturing 
- **Coverage by court** (`tools.foreshock_coverage.get`): Which of the 94 US bankruptcy courts Foreshock reads once an hour, which have a feed that shows no petition, and which are not covered, as the reader saw them: with the time each was last read and the number of business petitions recorded. Give `state` or `court` for a part of the table. Call this before you say that a company has not filed.
