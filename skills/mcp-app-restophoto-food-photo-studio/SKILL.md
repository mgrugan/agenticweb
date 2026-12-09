# RestoPhoto Food Photo Studio

Delivery photo specs and dish photo style guidance for restaurants on Uber Eats, Wolt and menus.

Hosted MCP server `https://api.restophoto.app/api/v1/mcp`, listed in the official MCP registry as `app.restophoto/food-photo-studio`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get official food delivery platform photo specs** (`tools.food_photo_studio_get_delivery_photo_specs.get`): Use this when looking up exact recommended pixel dimensions, aspect ratios, minimum resolutions, and square-crop rules for restaurant menu photos on Uber Eats, DoorDash, Wolt, Deliveroo, Glovo, Bolt Food, Pyszne.pl, Lieferando, Just Eat, Grubhub, and Seamless. Do not use to audit a specific photo file: use check_delivery_photo_compliance for that.
