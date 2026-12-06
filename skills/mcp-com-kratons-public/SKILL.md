# com.kratons/public

Kratons, boutique DMC: bespoke trips in Spain, Portugal, Morocco. Facts, catalog, reviews, requests.

Hosted MCP server `https://api.kratons.com/api/mcp`, listed in the official MCP registry as `com.kratons/public`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Kratons company facts** (`shopping.public_get_company_facts.get`): Who Kratons is: legal identity, address, contact channels, countries served, languages, services, pricing policy and how to request a proposal. Read-only.
- **Destinations with experiences** (`shopping.public_list_destinations.get`): Countries and cities where Kratons currently offers tours or tickets, with counts. Read-only.
- **Search experiences** (`shopping.public_search_experiences.search`): Tours and tickets Kratons operates, filtered by country, city and free text. Returns { experiences: [...] } with name, type, city, country, category, duration, free-cancellation flag and a summary — never prices or suppliers (Kratons quotes one package price per trip).
- **Sample itineraries** (`shopping.public_list_sample_itineraries.get`): Published sample itineraries Kratons operates, as { itineraries: [...] } (name, destination, duration, category, summary, day-by-day outline) to start a conversation from. Never prices or suppliers — every trip is quoted as one package price by a human advisor.
- **Traveller reviews** (`shopping.public_get_reviews.get`): Aggregate rating (1–5) and the newest traveller reviews of Kratons from Zicasso and Google, each attributed to the platform that published it, with a link to read them all. A source that cannot be read is listed as unavailable — never invented.
- **How to request a proposal** (`shopping.public_how_to_request_a_proposal.get`): The checklist a traveller or agent should send to Kratons to receive a bespoke proposal, the pricing policy, and how a human advisor follows up. Read-only.
