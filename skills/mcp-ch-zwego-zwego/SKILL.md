# Zwego: trainers, gyms & studios in Zurich

Find personal trainers, gyms and studios in Zurich, ranked by fit. Prices in CHF, EN and DE.

Hosted MCP server `https://zwego.ch/mcp`, listed in the official MCP registry as `ch.zwego/zwego`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find trainers, gyms and studios in Zurich** (`search.zwego_search_profiles.search`): Search personal trainers, gyms and studios in and around Zurich, ranked by fit for the person's sport, area, budget, language and where they want to train. Returns profile links, prices in CHF, languages and offers, why each result matches (and what is unknown, e.g. no published price), whether the owner runs the profile (claimedByOwner) or it is listed from the business's public information, and nextOffset for more results. With no results, says which single criterion to relax.
- **List sports on Zwego** (`search.zwego_list_sports.get`): Every sport and service with profiles on Zwego in Zurich, with how many trainers, gyms and studios offer it.
- **Read a Zwego guide** (`search.zwego_read_guide.get`): Guides about training in Zurich with live figures: what a personal trainer costs, whether health insurance pays, HYROX, Pilates, training after physio, English-speaking trainers. Without slug, lists the guides.
