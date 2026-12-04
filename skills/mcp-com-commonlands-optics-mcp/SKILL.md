# Commonlands Optics: M12 Lens and C-Mount Lens Finder + Field-of-View Calculator

M12 lens and C-mount lens finder with image-sensor matching and field-of-view calculator.

Hosted MCP server `https://mcp.commonlands.com/mcp`, listed in the official MCP registry as `com.commonlands/optics-mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Commonlands lens catalog** (`tools.optics_mcp_search_lens_catalog.search`): Search the Commonlands lens catalog by SKU, mount, lens type, M12, C-mount, or application text. For total track length (TTL), query the optical part number and read totalTrackLengthMm on its live result. For sensor part numbers such as AR0234, IMX290, and IMX477, or any "lens for <sensor>" request, use match_lens_to_sensor instead — sensor names are not searchable text here. Use this tool for FOV, HFOV, VFOV, DFOV, field of view, "lens for", lens-to-sensor, AR0234, IMX290, IMX477, and sensor part-number requests. It returns Commonlands data the model cannot derive: live backend FoV when confi
- **Get joined catalog snapshot status** (`tools.optics_mcp_get_catalog_snapshot_status.get`): Return fixture-backed joined catalog counts, validation status, source provenance, live connector readiness, and non-authoritative product-truth warning.
- **Get Shopify Storefront/UCP readiness** (`tools.optics_mcp_get_shopify_ucp_readiness.get`): Report connector-free Shopify Storefront MCP and UCP Catalog compatibility, launch blockers, and Commonlands engineering differentiators.
