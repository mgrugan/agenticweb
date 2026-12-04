# PutRoots

SF move agent: rentals with sources, no-SSN banking routes, and your move plan and drafts.

Hosted MCP server `https://www.putroots.com/mcp`, listed in the official MCP registry as `com.putroots/putroots`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search SF rentals, with provenance** (`tools.putroots_search_listings.search`): Search PutRoots' San Francisco rental index. Every row carries its source, the date we last saw it, and whether the landlord stated any requirements at all. Use this when someone asks what's available in SF at a price / bedroom count / neighborhood. Without a signed-in PutRoots account this searches the free sample only (3 listings per bedroom tier) and says so, with the true total.
- **Bank account / phone plan / SSN, for someone with no SSN yet** (`tools.putroots_newcomer_options.get`): The doors a newcomer has to walk through besides the apartment: opening a bank account, a credit card, a phone plan, or getting an SSN — specifically the routes that work without an SSN or US credit history. Returns real branches and stores (address, hours, phone) plus the no-branch options, each with its source and the date it was checked, and our firsthand account where we did it ourselves.
