# tokensto.cash

Live Surplus market prices and what unused Claude, OpenAI or OpenRouter API credit could return.

Hosted MCP server `https://tokensto.cash/mcp`, listed in the official MCP registry as `cash.tokensto/sell`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Surplus market snapshot** (`developer.sell_market_snapshot.get`): What AI models actually sold for on the Surplus Intelligence market in the last 24 hours: buyer spend, the share of list price buyers paid, list and cheapest quoted prices per 1M tokens, and healthy seller counts. Use it to check whether anyone is buying a given model (filter by model name) or what sells through a provider's keys. Whole-market figures, not any seller's earnings.
- **Can this key or plan be listed** (`developer.sell_check_eligibility.get`): Answers "can I sell my unused OpenAI, Claude or OpenRouter credits?" for a provider or subscription plan: whether the plan includes API credit and how much, funding requirements, automatic setup support, Surplus trust status, known outages and the provider guide URL. With no arguments, lists every provider and plan.
- **Get the link to start listing** (`developer.sell_start_listing.get`): Returns the tokensto.cash URL where the person starts a listing, with their provider preselected. Give them the link; they sign in and enter the key on the site. This tool lists nothing, takes no key and cannot act for the person.
