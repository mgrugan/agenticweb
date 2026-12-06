# Surfing Dog

Find businesses an AI assistant can book or order from, check a site for agents, reach an inbox.

Hosted MCP server `https://surfingdog.ai/mcp`, listed in the official MCP registry as `ai.surfingdog/search`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find businesses** (`media.search_search_businesses.search`): Find businesses AI agents can reach, by a few words in any language (query: "florist"), a place (near: a town or a point; country), category (list_categories) and filters (attributes and payments: list_attributes), each only leaving businesses out; software, API and AI companies only when asked for (category software-ai). Results come by how well they match (a whole word of its name first, only for one of the kind the words name when they name one, then the category all the words name together, then the rest, in the eight bands of GET /v1/ranking), then in the published order (order nearest: b
- **Categories** (`media.search_list_categories.get`): Every category slug with its labels and kind (software_and_ai is kept apart). Pass a slug as category to search_businesses.
- **Attributes** (`media.search_list_attributes.get`): The attributes a search may ask for (delivery, walk_ins, wifi…) and the payments accepts takes: pass keys as attributes, and payments as accepts, to search_businesses.
