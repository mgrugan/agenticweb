# PebbleLaunch

Submit your product to PebbleLaunch daily launches, track its status, and read launches.

Hosted MCP server `https://pebblelaunch.com/mcp`, listed in the official MCP registry as `com.pebblelaunch/launches`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List PebbleLaunch launches** (`shopping.launches_list_launches.get`): Products launching on PebbleLaunch on a given UTC day (default today): featured first (labelled), then by human votes.
- **Launch calendar** (`shopping.launches_get_launch_calendar.get`): Seats left per upcoming UTC day (free queue, premium, featured) and the next day with a free seat.
