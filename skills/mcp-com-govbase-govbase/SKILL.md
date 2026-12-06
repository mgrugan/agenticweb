# Govbase

U.S. federal policy data — bills, Congress members, voting records, and civic info.

Hosted MCP server `https://api.govbase.com/mcp`, listed in the official MCP registry as `com.govbase/govbase`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Policies** (`data.govbase_search_policies.search`): Search U.S. federal policies and legislation by keyword, topic, or bill name. Returns a list of matching policies with summaries.
- **Search Members of Congress** (`data.govbase_search_members.search`): Search current U.S. members of Congress by name, state, party, or chamber. Returns a list of matching members with key details.
- **Get Story Bundles** (`data.govbase_get_stories.get`): List current story bundles tracking ongoing policy issues. Returns a feed of active stories grouping related policies and developments.
