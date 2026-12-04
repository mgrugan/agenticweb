# Californiacarquotes

Indicative US auto insurance prices for agents: rating facts only, no PII, consented path to agents.

Hosted MCP server `https://californiacarquotes.com/`, listed in the official MCP registry as `com.californiacarquotes/quote-exchange`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check eligibility** (`tools.quote_exchange_check_eligibility.get`): Check whether we can return quotes for a state before any personal details are collected. Call this first. Returns the states we are licensed in, what we can do in each, and how many licensed agents can take a request there.
- **Data use terms and consent wording** (`tools.quote_exchange_data_use_terms.get`): What happens to anything you send us: who receives it, for what purpose, how long it is kept, how your human revokes it, and the exact consent wording to present before request_agent_contact. Machine readable so you can evaluate the exchange before making it.
