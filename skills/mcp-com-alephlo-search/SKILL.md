# alephlo search (no sign-in)

Search alephlo's worldwide 'have / need' listings — goods, jobs, services, homes. Read-only.

Hosted MCP server `https://alephlo.com/mcp`, listed in the official MCP registry as `com.alephlo/search`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Listing categories** (`search.search_list_listing_categories.get`): All listing (classifieds) sections and categories — vehicles, real estate, jobs, services, electronics, home, fashion, kids, hobbies, animals, food, business, education, community, people (co-founders, teammates, travel companions…) — with names in the requested language, the number of active listings, and structured fields: each section's `fields` (e.g. vehicles: make, model, year, mileage_km, fuel; real estate: deal, property, rooms, area_m2; jobs: employment, salary_min/max, salary_period); a category with a finer set of its own names it in `fieldset`, whose fields are listed once in `field
- **Search listings** (`search.search_search_listings.search`): Find classified listings worldwide: things for sale or wanted, jobs and resumes, services, property to rent or buy. Filter by free text — write it in the person's own language: listings also carry search words in English and in their country's languages (often Russian and Uzbek too), so a listing written in another language is usually found; nothing found → try the English words too. Also filter by category or section slug, type ('offer' = someone has / sells / rents out / offers a service; 'want' = someone looks for it. Jobs: a VACANCY is 'offer' (an employer offers a job), a RESUME is 'want'
