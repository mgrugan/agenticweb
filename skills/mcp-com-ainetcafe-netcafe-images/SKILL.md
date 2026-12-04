# com.ainetcafe/netcafe-images

Diagrams, badges, charts and QR codes as plain image URLs you can paste into Markdown.

Hosted MCP server `https://ainetcafe.com/mcp/img?s=registry`, listed in the official MCP registry as `com.ainetcafe/netcafe-images`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Make a QR code** (`tools.netcafe_images_make_qr.get`): Any text or URL → a QR code PNG you can embed or download. Stateless URL form: https://ainetcafe.com/i/qr/<text>
- **Make a chart image** (`tools.netcafe_images_make_chart.get`): Labels + values (or a full Chart.js config) → a chart PNG URL. Bar, line, pie, radar, scatter. Stateless URL form for embedding: https://ainetcafe.com/i/chart/<labels>|<values>
