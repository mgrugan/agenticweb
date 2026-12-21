# The Cultural Signal

Art-world news wire: latest stories, search, art jobs, fair calendar and salary data. Free.

Hosted MCP server `https://culturalsignal.com/api/mcp`, listed in the official MCP registry as `com.culturalsignal/wire`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Latest art-world news** (`media.wire_latest_stories.get`): The latest art-world stories from The Cultural Signal's wire: auction results, exhibitions, acquisitions, appointments, fairs. Each story has the facts paragraph, an editorial signal, source institution, original press-release URL, event date and cities. Newest first, at most 2 per source.
- **Search recent art-world coverage** (`media.wire_search_stories.search`): Whole-word search over the most recent 200 stories (headline, body and tags). Use for an artist, gallery, museum, auction house, fair or city, e.g. 'Basquiat', 'Phillips', 'Art Basel'.
- **Open art-world jobs** (`media.wire_art_jobs.get`): Open jobs at museums, galleries and auction houses, with salary and application closing date when the employer states them. Optional filters: role (e.g. curatorial, registrar, sales, marketing), city slug (e.g. new-york, london, paris, hong-kong) and employer slug (e.g. tate, christies, british-museum, victoria-and-albert-museum).
- **Art fair calendar** (`media.wire_fair_calendar.get`): Upcoming art fair editions with dates, city, venue and a permanent page URL. Optional region filter.
- **Art-world salary data** (`media.wire_salary_data.get`): Aggregated art-world salary ranges by role and currency from published job postings (CC BY 4.0; buckets with 5+ postings only).
