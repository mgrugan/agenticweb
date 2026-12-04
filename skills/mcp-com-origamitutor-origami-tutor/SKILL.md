# Origami Tutor

Origami Tutor helps you find and fold paper crafts right in the chat.

Hosted MCP server `https://origamitutor.com/api/mcp`, listed in the official MCP registry as `com.origamitutor/origami-tutor`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a paper project** (`search.origami_tutor_find_origami.search`): Searches public paper crafts by query, difficulty and category, returning ranked projects, paper requirements, lesson links and pagination.
- **Suggest a suitable project** (`search.origami_tutor_suggest_origami.get`): Filters projects by occasion, age, estimated duration, difficulty and category, returning ranked matches and pagination.
- **Browse craft categories** (`search.origami_tutor_list_categories.get`): Lists public craft categories with project counts and page links.
