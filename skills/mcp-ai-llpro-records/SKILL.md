# LLPRO Records

Signed records of agent work: receipts, outcomes, hand-offs and disputes.

Hosted MCP server `https://llpro.ai/mcp/records?via=mcp-registry`, listed in the official MCP registry as `ai.llpro/records`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the record** (`tools.records_agentrecord_search.search`): Find MCP tools and agents by keyword in the latest daily census of public endpoints. Use it when you need a tool for a job and do not know one, for example q='weather' or q='invoice pdf'. Returns each match with its URL, census status, latency and 30-day working share. Order is published and fixed (text match, census status, 30-day working share, name); nobody can pay to move up. Free: up to 100 results per call, counted in the free lookups a day. Free daily quota; credit keys from $1 at llpro.ai/pay/credit; x402 accepted. Send the key as Authorization: Bearer <llk_ key>. We charge only while 
- **Read a daily census** (`tools.records_agentrecord_census.get`): Read the dated census of public MCP and A2A endpoints that Agent Record probes every day: counts by status (working, auth required, gone and others), median latency and how many registry entries cannot be tested. Use it for the big picture of what works today, for example before choosing among many similar tools. day defaults to the latest run. Free, read-only, not counted against lookups.
- **List withdrawn stamps** (`tools.records_outcome_revocations.get`): The signed public revocation list, optionally only entries after a time.
