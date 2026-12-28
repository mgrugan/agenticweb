# WEOS

Read-only aluminium window, telescopic door and shower configuration and indicative estimates.

Hosted MCP server `https://weos.allukraft.com/mcp`, listed in the official MCP registry as `com.allukraft.weos/estimator`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_products** (`tools.estimator_get_products.get`): Find the relevant WEOS window, door, shower, partition, iron gate, grill or aluminium louver product. Return named series, public feature pages and signup links. Call get_configurations before estimating; never infer product specifications.
- **get_configurations** (`tools.estimator_get_configurations.get`): Get supported layouts, gallery designs with thumbnails where available, glass and finish codes, required inputs, clarification questions and relevant public design/enquiry links. Ask for missing specifications before using confirmed estimate mode.
