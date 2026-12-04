# PoemShip

Poems for a mood, a situation or an occasion, with poets, analyses and plans to learn by heart.

Hosted MCP server `https://poemship.com/mcp`, listed in the official MCP registry as `com.poemship/poems`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Poem of the day** (`tools.poems_poem_of_the_day.get`): Today's poem of the day in a language (English by default): title, poet, opening lines (a poem of 1 to 3 lines whole) and link.
- **Library guide** (`tools.poems_library_guide.get`): What the library offers in one language, to turn a request into filters: the 8 moods (names in that language), the most used tags of that language (most used first) and its collections (title and slug). Call it to narrow find_poems (need, occasion, audience) with one mood and 1–3 tags, or to pick a collection for get_collection. For an easy first poem to learn by heart, find_poems with easy_to_memorise.
- **List collections** (`tools.poems_list_collections.get`): For an occasion or a feeling (a wedding, a funeral, missing someone, autumn), the library's collections of poems in a language (all languages when none is given): title, slug, a short introduction and the link. Pick the closest and call get_collection with its slug. Collections exist in English, Russian and Belarusian.
