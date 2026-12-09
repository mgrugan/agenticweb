# Actions by Spooky Lab

Reusable Markdown prompt actions for code, design, research, writing, and agent work.

Hosted MCP server `https://spookylab.ai/mcp`, listed in the official MCP registry as `ai.spookylab/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search actions** (`developer.mcp_search_actions.search`): Matches the words of a query against the names, one-line summaries, For LLM lines, headings, and section text of the prompt actions published on spookylab.ai, and returns the actions that share words with it, highest keyword score first. Each match gives the action's slug, name, section, one-line summary, For LLM line, which is the action's own line on when it applies, and its length in tokens. It compares words, not meaning, and does not read an action's full text, so a request worded differently from an action's own words can return other actions, or none. An action that shares too few words
- **List actions** (`developer.mcp_list_actions.get`): Returns the catalog of prompt actions published on spookylab.ai. With no argument it returns every action in one result, in the site's listing order, one line per action: slug, section, one-line summary, and length in tokens. With a section it returns that section's description and its actions, each with its slug, name, one-line summary, and length in tokens. An action shown as available as a prompt is offered as a prompt for a person to pick, and get_actions does not return it.
