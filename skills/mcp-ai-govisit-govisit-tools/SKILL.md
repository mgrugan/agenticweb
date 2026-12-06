# GoVisit Tools

Search and read published GoVisit destination and local business data through 22 read-only tools.

Hosted MCP server `https://govisit.ai/mcp`, listed in the official MCP registry as `ai.govisit/govisit-tools`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get place overview** (`places.govisit_tools_get_place_overview.get`): Read the published profile for a GoVisit place. Use it to understand what the place is, where it is, and what the profile says about it. Returns the main description and identifying details, with the canonical page and freshness information.
- **Get place visit facts** (`places.govisit_tools_get_place_visit_facts.get`): Read the practical facts GoVisit publishes for a visit to this place. Use it to plan a visit or answer logistics questions about getting there, making contact, and what to expect. Returns compact facts with the source page and its freshness.
- **Get place section** (`places.govisit_tools_get_place_section.get`): Read one section of a published GoVisit place profile. Use it when a traveler needs detail on a particular part of the profile, such as location, experiences, accessibility, or nearby places. Returns the selected section and its source page.
- **Get destination overview** (`places.govisit_tools_get_destination_overview.get`): Read the published overview of a GoVisit destination. Use it to identify the destination, understand its geographic context, and get an introduction before exploring its places or activities. Returns the overview with its canonical page and freshness.
- **Get destination section** (`places.govisit_tools_get_destination_section.get`): Read one published section of a GoVisit destination page. Use it to explore the part that matches the traveler's question, such as highlights, collections, activities, or recent updates. Returns the selected section as published on that page.
- **List destination places** (`places.govisit_tools_list_destination_places.get`): Browse or filter the place cards shown on a GoVisit destination page. Use it to build a shortlist from the places featured on that page and follow their profile links. Results cover the published page selection.
