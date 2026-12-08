# Celebriza invitations

Animated online invitations: find a design, build it from plain words, preview it, get the link.

Hosted MCP server `https://celebriza.com/mcp`, listed in the official MCP registry as `com.celebriza/invitations`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find invitation designs** (`search.invitations_find_designs.search`): Search Celebriza animated invitation designs by occasion, theme or age (for example "dinosaur birthday for a 6 year old", "boho wedding", "baby shower girl"). Returns designs with price, description, a page with a video, and a live demo.
- **List occasions** (`search.invitations_list_occasions.get`): List the occasions Celebriza has invitation designs for (birthdays, weddings, baby showers, holidays and themes), with how many designs fit each and the celebriza.com page that shows them. Use it when the user is browsing or not sure what kind of invitation they need.
- **Celebriza pricing** (`search.invitations_pricing.get`): Celebriza prices: Free, Classic $2.99, Signature $4.99 and Premiere $9.99 (weddings and 3D Cinema), paid once per invitation, unlimited guests, no app for guests.
