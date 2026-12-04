# Menlo

Complete a Menlo application, attach documents, request carrier quotes and answer follow-ups.

Hosted MCP server `https://www.menloinsurance.com/mcp`, listed in the official MCP registry as `com.menloinsurance/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find Menlo insurance products** (`tools.mcp_list_products.get`): Use this when a customer wants insurance coverage or a quote and you need the product Menlo can quote and where, for example builders risk for a renovation, vacant home insurance, a DIC policy alongside the California FAIR Plan, or event insurance. Returns published formIds, labels, states and website links, and the application process once for all of them. When the customer wants help insuring their risk, continue with start_quote. General product browsing needs no contact details. Availability does not guarantee eligibility or a carrier quote. Do not use for claims or changes to an existing 
