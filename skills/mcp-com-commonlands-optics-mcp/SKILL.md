# Commonlands Optics: M12 Lens and C-Mount Lens Finder + Field-of-View Calculator

M12 lens and C-mount lens finder with image-sensor matching and field-of-view calculator.

Hosted MCP server `https://mcp.commonlands.com/mcp`, listed in the official MCP registry as `com.commonlands/optics-mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Commonlands lens catalog** (`tools.optics_mcp_search_lens_catalog.search`): Find lens families by part number or terms like "9mm IR corrected M12" or "3mm fisheye". A 3mm search includes 2.5 mm up to but excluding 3.5 mm. Exact matches rank first. Use "3mm EFL" for exact only. Report the actual eflMm and use totalTrackLengthMm for TTL. Pass nextOffset as offset for more results. For sensor or FoV requirements use match_lens_to_sensor, then calculate_field_of_view. If empty, check read_shopify_products with fewer terms. Resolve the family with resolve_lens_product and verify the full SKU in Shopify before quoting stock or price.
- **Get joined catalog snapshot status** (`tools.optics_mcp_get_catalog_snapshot_status.get`): Return fixture-backed joined catalog counts, validation status, source provenance, live connector readiness, and non-authoritative product-truth warning.
- **Get Shopify Storefront/UCP readiness** (`tools.optics_mcp_get_shopify_ucp_readiness.get`): Report connector-free Shopify Storefront MCP and UCP Catalog compatibility, launch blockers, and Commonlands engineering differentiators.
