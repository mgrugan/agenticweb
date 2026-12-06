# Ada Çetin Sigorta Aracılık

Turkish insurance quotes in ChatGPT (Claude soon): kasko, DASK, travel health and more. Sign-in.

Hosted MCP server `https://mcp.adacetinsigorta.com/mcp`, listed in the official MCP registry as `com.adacetinsigorta/insurance`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Ürünleri listele** (`travel.insurance_list_products.get`): Lists the insurance products a quote can be requested for, with the quote form fields of each (path, label, required, options). Fields with `input: "lookup"` take a code from a list, which search_field_options returns; `dependsOn` lists the fields whose values that list needs first. No sign-in needed. Returns no personal data.
