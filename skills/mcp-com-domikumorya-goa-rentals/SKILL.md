# Domik u morya - Goa rentals

Search long-term and holiday rentals in North Goa, India. Read-only, prices in INR.

Hosted MCP server `https://domikumorya.com/mcp`, listed in the official MCP registry as `com.domikumorya/goa-rentals`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search rentals in Goa** (`search.goa_rentals_search_properties.search`): Search long-term and holiday rentals in North Goa, India (Morjim, Arambol, Mandrem, Ashwem, Siolim...). Pass the user's request as plain text in `query`, in any language (e.g. '2BHK in Mandrem under 60k for January, quiet, with AC'), and/or explicit filters; explicit filters win. Returns up to 10 places, newest first, with monthly and nightly prices in Indian rupees, distance to the beach, amenities, photos, the date the owner last confirmed availability and a Telegram link where the user contacts the realtor. With `stay_month`, only that month's explicit tariff is used for the displayed price
- **Areas and property types** (`search.goa_rentals_get_locations.get`): Areas of North Goa we have places in and property types, with counts. Call it first to learn valid `location` and `type` values. Read-only.
