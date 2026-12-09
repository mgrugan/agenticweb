# Convivial Concierge

Find apartments on Convivial Concierge, the free resident app, and see what it costs owners.

Hosted MCP server `https://convivialconcierge.com/mcp`, listed in the official MCP registry as `com.convivialconcierge/convivial-concierge`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find apartments** (`search.convivial_concierge_find_apartments.search`): List apartment communities on Convivial Concierge, optionally filtered by city, state, bedrooms, budget or pets. Returns each property with its rent range and page URL. Rents are listing ranges; send the renter to the property page for live availability.
- **Convivial Concierge pricing** (`search.convivial_concierge_get_pricing.get`): What Convivial Concierge costs apartment owners and managers, and what it costs residents (nothing).
- **Start a Convivial Concierge pilot** (`search.convivial_concierge_get_started.get`): For apartment owners, operators and property managers who want Convivial Concierge at their properties. Returns a sign-up link with the company and portfolio size already filled in. The owner finishes the short form themselves (name and work email) and picks a time with the founder; nothing is submitted by this tool.
