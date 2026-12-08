# POD Preflight

Checks print-on-demand artwork and listings for Merch, Redbubble, Printful, TeePublic and Etsy.

Hosted MCP server `https://pod-preflight.vercel.app/mcp`, listed in the official MCP registry as `app.vercel.pod-preflight/pod-preflight`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check listing text** (`tools.pod_preflight_check_listing.get`): Screen listing text before publishing. merch_on_demand: brand (50), title (60), bullet1/bullet2 (256), description (2000) limits plus Amazon's listing rules (no contact info, reviews, shipping/Prime, charity promises, 'gift' wording, promotional phrases, fabric/quality claims, special print effects) and well-known trademark names. etsy: title (140), up to 13 tags of 20 characters, duplicates and trademark names. Not a trademark clearance.
- **Get platform artwork specs** (`tools.pod_preflight_get_platform_specs.get`): Current artwork rules for Amazon Merch on Demand, Redbubble, Printful and TeePublic: accepted formats, max file size, minimum and recommended pixel sizes per product, transparency and colour mode, with source links and the date last verified. Call with no platform to list platforms and product ids.
