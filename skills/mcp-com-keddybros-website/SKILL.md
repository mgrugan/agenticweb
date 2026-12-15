# Keddy Bros

Wholesale produce supplier in Kentville, Nova Scotia - read-only business info, products and contact

Hosted MCP server `https://www.keddybros.com/api/mcp`, listed in the official MCP registry as `com.keddybros/website`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Business info** (`tools.website_get_business_info.get`): Legal name, address, phone, email, office hours, and who this wholesale business serves. No prices.
- **Product categories** (`tools.website_list_product_categories.get`): Published wholesale product names grouped as vegetables, fruit, and herbs. Not a live stock or price list.
- **Contact and ordering** (`tools.website_get_contact_and_ordering_inf.get`): Phone, email, office hours, delivery days, order cutoff, and how a person sends a wholesale enquiry. Does not send email or submit the form.
