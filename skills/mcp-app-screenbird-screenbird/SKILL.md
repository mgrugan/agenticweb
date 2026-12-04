# Screenbird

Digital signage for agents: screens, files, designs, data feeds, playlists, schedules and more.

Hosted MCP server `https://mcp.screenbird.app/mcp`, listed in the official MCP registry as `app.screenbird/screenbird`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Screenbird help** (`data.screenbird_search_help.search`): Search the Screenbird help center (how features work, setup, troubleshooting). Returns up to 3 articles with title, summary and link; set full to true for the complete text of each article.
- **Get install steps for a player** (`data.screenbird_get_install_steps.get`): Steps to install the Screenbird player on a device type, ending with the pairing code that the user enters in the dashboard.
