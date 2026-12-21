# Animaclarus: Google Ads for vet practices

Google Ads for US vet practices: check if a market is open, scan the site, request a free audit.

Hosted MCP server `https://animaclarus.com/mcp`, listed in the official MCP registry as `com.animaclarus/vet-practice-check`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check a veterinary practice** (`tools.vet_practice_check_check_vet_practice.get`): Checks whether Animaclarus can take on a veterinary practice and gives a quick look at its website. Returns: whether the practice's metro market is open, taken, or unknown (Animaclarus works with one practice per market); mobile page speed from Google PageSpeed Insights; which Google tags are on the homepage; plain findings; and Animaclarus's price and what it includes. Read-only.
