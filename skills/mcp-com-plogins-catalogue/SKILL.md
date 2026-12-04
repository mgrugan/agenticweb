# Plogins WooCommerce plugin catalogue

Find a WordPress or WooCommerce plugin for a shop problem and read its free and paid editions.

Hosted MCP server `https://plogins.com/mcp`, listed in the official MCP registry as `com.plogins/catalogue`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List all plugins** (`shopping.catalogue_list_plugins.get`): Every published Plogins plugin with a one-line summary and its page URL.
- **Recent feature releases** (`shopping.catalogue_recent_releases.get`): Latest releases with their new and changed features, optionally for one plugin.
- **Search documentation and guides** (`shopping.catalogue_search_docs.search`): Full-text search over plogins.com: plugin documentation (English and Polish), setup steps, settings, limits and the WooCommerce guides. Use it for how-to questions, e.g. 'how to send an invoice to KSeF', 'Omnibus lowest price setup', 'archive old orders'. Returns the best matching passages as Markdown with their page links.
