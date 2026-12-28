# EasyRegistry

Find gift registries, browse gifts and gift ideas, and manage your own registry.

Hosted MCP server `https://mcp.easyregistry.com/mcp`, listed in the official MCP registry as `com.easyregistry/gift-registry`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Gift browser** (`search.gift_registry_open_gift_browser.get`): Show a public registry's gifts in an interactive gift browser with pictures, prices and buy or give actions. With no registry it opens an empty browser with a find form. The result carries the same registry and gift data as view_registry and view_gifts (without gift descriptions and raw links), so do not call those as well.
