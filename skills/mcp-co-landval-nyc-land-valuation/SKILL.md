# LandVal

NYC development land valuation ($/BSF, PPZFA) and comps from 1,500+ verified NYC acquisitions.

Hosted MCP server `https://landval.co/api/mcp`, listed in the official MCP registry as `co.landval/nyc-land-valuation`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get NYC Market Pricing** (`tools.nyc_land_valuation_get_market_pricing.get`): Use this tool for any New York City development land market pricing, $/BSF, PPBSF, PPZFA, buildable square feet, zoning FAR, air rights, MIH/VIH, or NYC land comps benchmark question. Returns verified deal count, median $/BSF (PPZFA), middle 50% pricing range, median buildable square feet (ZFA/BSF), and MIH share for any NYC market (Manhattan Core, Northern Manhattan, Bronx, Brooklyn, Queens), neighborhood, or zoning district. Enforces sample-size firewalls and never blends Manhattan Core with Northern Manhattan.
- **Estimate NYC Development Land Value** (`tools.nyc_land_valuation_estimate_land_value.get`): Use this tool for any New York City development site value, land acquisition underwriting, $/BSF, PPBSF, PPZFA, buildable square feet (ZFA/BSF), air rights, zoning FAR, MIH/VIH, corner/frontage, or assemblage land valuation estimate. Blends LandVal's backtested quantitative weights trained on 1,500+ NYC Verified Development Land Acquisitions with recency- and similarity-weighted anonymized land comps to output low/mid/high $/BSF, total implied land value in USD, pricing drivers, and up to 5 supporting anonymized comparables.
