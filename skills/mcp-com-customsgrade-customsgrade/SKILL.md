# CustomsGrade

Any store link: which products to sell from a US warehouse, the saving, and 2026 US duty.

Hosted MCP server `https://customsgrade.com/api/mcp`, listed in the official MCP registry as `com.customsgrade/customsgrade`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Explain a customs term** (`shopping.customsgrade_explain_term.get`): Plain-English definition of a customs document or term (certificate of origin, ISF, HS code, Incoterms...) with who supplies it and an official source. Terms: Commercial invoice, Packing list, Bill of lading, Certificate of origin, Rules of origin, HS code, Import declaration (Australia), ISF (10+2), Customs bond (US), De minimis, Incoterms, Customs broker, Biosecurity (Australia), UFLPA, DDP (delivered duty paid), 3PL (third-party logistics warehouse), Transaction value (customs value), Merchandise processing fee (MPF), Section 301 tariffs, Entry Type 13. Read-only.
- **Get an importing guide** (`shopping.customsgrade_get_guide.get`): Returns a dated, sourced guide by slug. With no slug it lists the guides. Slugs: ship-to-us-customers-parcel-or-us-warehouse, us-entry-type-13-postal-parcels, us-tariffs-for-australian-brands, documents-to-import-into-australia, claim-free-trade-agreement-duty-rate, why-shipments-get-held-at-customs, us-import-documents-checklist, importing-lithium-battery-products. Read-only.
- **Check customs readiness for a shipment** (`shopping.customsgrade_check_readiness.get`): Structured check for one shipment: grade A-F, score, the documents customs will ask for and who supplies each, the trade-agreement origin rule, hold risks and dollar estimates. Read-only. Planning estimate and general information, not customs, tax or legal advice; a licensed customs broker files entries and confirms classification and value.
- **Get the dated rules for a trade lane** (`shopping.customsgrade_get_lane_rules.get`): Answer-first summary for importing a product family from one country to another, with documents, origin rule, watchouts, official sources and the canonical page URL. Read-only.
- **List published lanes** (`shopping.customsgrade_list_lanes.get`): The reviewed launch lanes (origin, destination, product) with their page URLs. Read-only.
