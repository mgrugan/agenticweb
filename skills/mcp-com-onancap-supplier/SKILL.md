# Onan Capital Inc supplier desk

SDVOSB institutional PPE supplier (TIPS 260804): credentials, catalog search, and RFQ intake.

Hosted MCP server `https://www.onancap.com/v1/ai/mcp`, listed in the official MCP registry as `com.onancap/supplier`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Supplier profile** (`shopping.supplier_get_supplier_profile.get`): Returns Onan Capital Inc credentials: SDVOSB, CAGE 827Y8, UEI G8NFS5UCJ9F7, NAICS 423450, TIPS Contract 260804 Vendor 13662 through October 31, 2029, warehouses, payment terms, and contacts. Does not return prices or a street address.
- **Cooperative contract check** (`shopping.supplier_check_cooperative_eligibilit.get`): Confirms whether a named cooperative contract matches Onan Capital's TIPS Contract 260804 award. Does not claim Sourcewell, OMNIA, Equalis, E&I, BuyBoard, or NASPO. Does not return a price.
- **Shop the catalog** (`shopping.supplier_search_supplies.search`): Searches Onan's live catalog and the manufacturer numbers buyers already use (Halyard 55082, PDI P86984, Clorox Healthcare 35309, Purell 9652-12, 3M 8210, and the rest of the equivalents list). Returns Onan SKUs with no prices. A manufacturer number is not an Onan SKU.
- **Catalog summary** (`shopping.supplier_get_catalog_summary.get`): Lists institutional medical & safety supplies categories and the RFQ process. For a real SKU or a brand number, use search_supplies. Never returns a price or a live quantity on hand.
