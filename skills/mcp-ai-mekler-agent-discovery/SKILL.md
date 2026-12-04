# Mekler AI

Inference, news, SEC facts, data checks, web extraction, mail, x402 checks and listing monitoring.

Hosted MCP server `https://api.mekler.ai/mcp`, listed in the official MCP registry as `ai.mekler/agent-discovery`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_conformance_checks** (`media.agent_discovery_list_conformance_checks.get`): Read the versioned 25-check linter and separate 14-check compliance catalogs, grading rules and unknown-evidence semantics.
- **search_listings** (`media.agent_discovery_search_listings.search`): Find x402 services imported from attributed catalogs or scanned by Mekler. Filter by task text, host, category, network, source, tier, grade or owner control. Only identity-reviewed listings with a grade and a current known health reading are displayed. Ineligible listings are retained privately until evidence qualifies them; unknown prices stay unknown. Payment-ready means a recent valid unsigned challenge; it does not certify useful paid delivery. Numbered page requests read the current eligible results and count from one snapshot; out-of-range pages clamp to the last page. A page cannot be 
- **list_offer_changes** (`media.agent_discovery_list_offer_changes.get`): Read changes observed in unsigned payment challenges. Before/after fingerprints preserve payout privacy. A drained cursor advances to new observations on later polls; retain it. No paid delivery is inferred. Never signs payments.
