# CakeLab — AI Cake Studio & Calculator

Size cakes by guest count, estimate US bakery prices, and build CakeLab Studio render links.

Hosted MCP server `https://cakelab.app/mcp`, listed in the official MCP registry as `app.cakelab/cakelab`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Calculate cake servings & tier sizes** (`tools.cakelab_calculate_cake_servings.get`): Recommend the tier count and exact pan sizes for a cake that serves a given guest count, with a tier-by-tier servings breakdown (wedding 1"x2" and party 1.5"x2" slices). Uses CakeLab's free cake serving calculator logic. Returns a prefilled link to https://cakelab.app/cake-serving-calculator and a Studio link.
