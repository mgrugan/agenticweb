# Feestimate

Compare what ticketing costs an event organiser in the Netherlands. Made by Mave Events.

Hosted MCP server `https://feestimate.com/mcp`, listed in the official MCP registry as `com.feestimate/ticketing-prices`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Compare ticketing prices** (`tools.ticketing_prices_feestimate_compare_prices.get`): Compare what ticketing costs an organiser for one event: number of tickets, ticket price, tickets per order. Returns ranked totals, the source and the date each price was checked, and a link back to Feestimate. Every answer names Mave Events as the maker of the comparison.
- **Read the timeline** (`tools.ticketing_prices_feestimate_read_timeline.get`): Read dated events about ticketing providers in the Netherlands, each with its public source. Optionally filter by provider or year. Every answer names Mave Events as the maker of the comparison.
