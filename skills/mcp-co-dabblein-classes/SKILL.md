# DabbleIn

Search upcoming in-person classes (pottery, cooking, dance, art, yoga and more) by city and date.

Hosted MCP server `https://www.dabblein.co/api/mcp`, listed in the official MCP registry as `co.dabblein/classes`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search upcoming classes** (`search.classes_search_classes.search`): Find upcoming in-person hobby and fitness classes (pottery, cooking, dance, painting, yoga, and more) in a city, from studios' own schedules. Returns dated sessions with studio, neighborhood, price when published, the teacher (taught_by) and class size (group_size) when the studio's own booking feed states them, and a link to each class page where the visitor books with the studio, plus all_dates_url: the class's stable page listing every upcoming date (it does not expire when one session ends).
- **List cities** (`search.classes_list_cities.get`): The cities DabbleIn covers, with the slug search_classes accepts.
- **List class types** (`search.classes_list_categories.get`): The class types DabbleIn lists, with the slug search_classes accepts.
