# ScreenCompare

Compare TV and monitor sizes, get screen dimensions and PPI, and find TV sizes by distance.

Hosted MCP server `https://screencompare.app/mcp`, listed in the official MCP registry as `app.screencompare/screen-size`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Compare two screen sizes** (`search.screen_size_compare_screens.get`): Compare the width, height and area of two TVs or monitors from their diagonals in inches and aspect ratios. Returns inches and centimeters. Use for questions such as "how much bigger is a 65-inch TV than a 55-inch TV" or "27-inch 16:9 versus 34-inch ultrawide".
- **Screen dimensions and pixel density** (`search.screen_size_screen_dimensions.get`): Get the width, height and area of a TV or monitor screen from its diagonal in inches and aspect ratio. Add horizontal and vertical resolution to get pixels per inch; the resolution then sets the aspect ratio.
