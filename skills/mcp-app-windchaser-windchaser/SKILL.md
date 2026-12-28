# WindChaser

Kitesurf, wing foil and windsurf spots worldwide: rideable days per month, hazards, rules and stays.

Hosted MCP server `https://windchaser.app/mcp`, listed in the official MCP registry as `app.windchaser/windchaser`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find spots for a month** (`tools.windchaser_find_spots_by_month.search`): Returns up to 10 kitesurf, wing foil and windsurf spots worldwide, ranked by how many days in ten are rideable in the given month ("7 in 10 days rideable in March"), optionally filtered by sport, country, water type and rider level. Each spot carries that month’s figure, its windiest month, sports, water type, levels, whether the figures are checked against a weather station or modelled, any caveat, and its WindChaser page link. The figures are long-term monthly averages from each spot’s multi-year wind record, for choosing when and where to go; they are not a forecast. Answers asks like "wher
- **Search spots by name** (`tools.windchaser_search_spots.search`): Returns up to 10 WindChaser spots whose name, region or country holds the words given, with each spot’s slug, windiest month and its days rideable in ten, sports, water type, levels and page link. The slug is what get_spot, compare_spots and get_stays take. Answers "is Tarifa on WindChaser", and finds the spot behind a place name such as "Dakhla", "Lake Garda" or "Cabarete".
- **List countries** (`tools.windchaser_list_countries.get`): Returns every country that has WindChaser spots, with how many spots each has, in the English names the other tools take as country. Answers "which countries do you cover" and "do you have spots in Portugal".
