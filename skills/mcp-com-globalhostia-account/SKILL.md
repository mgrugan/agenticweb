# GlobalHostia Account

Manage your GlobalHostia account: domains, DNS, email, hosting, servers, invoices and support.

Hosted MCP server `https://globalhostia.com/mcp`, listed in the official MCP registry as `com.globalhostia/account`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search hosting plans** (`tools.account_search_plans.search`): Search GlobalHostia hosting, VPS, dedicated server, SSL and email plans by keyword, category, location and maximum monthly price. Returns plans with key specs, live price and product page. No sign-in needed.
- **Search premium domains for sale** (`tools.account_search_premium_domains.search`): Premium domain names GlobalHostia has for sale (its own listings and selected registrar-marketplace listings), filtered by keyword, extension and maximum price (USD). Returns each name with its one-time price (or "make an offer") and the listing page, where the customer sends a purchase request; GlobalHostia confirms it, sends a secure invoice and transfers the domain. This tool never takes payment. No sign-in needed.
- **Get refund, renewal and tax policies** (`tools.account_get_policies.get`): GlobalHostia customer policies from the published terms: money-back guarantee, domain and SSL refunds, cancellation, automatic renewal, billing, taxes and VAT, domain expiry, with the source link.
