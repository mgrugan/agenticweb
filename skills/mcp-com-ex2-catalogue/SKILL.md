# Ex2 catalogue

Plans, prices and domain names of Ex2, web host from Québec: compare plans, check domains.

Hosted MCP server `https://www.ex2.com/mcp`, listed in the official MCP registry as `com.ex2/catalogue`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Ex2 product lines** (`tools.catalogue_list_product_lines.get`): The product lines Ex2 sells (green shared hosting, WordPress, WooCommerce, email, VPS, dedicated servers, ...), each with its page and the ids of its plans. Start here to find the line that fits a need.
- **List Ex2 plans** (`tools.catalogue_list_plans.get`): Plans with their prices and main features. Pass line to get one product line (recommended); without it, every plan of every line (about 10,000 tokens).
- **Get an Ex2 plan** (`tools.catalogue_get_plan.get`): One plan in detail: prices per billing cycle and first-year discount, features, and its full specification table (disk space, sites, mailboxes, backups, support...).
- **Get Ex2 domain prices** (`tools.catalogue_get_domain_pricing.get`): One-year prices to register, transfer and renew a domain name, per extension, with the link to order one. Pass tlds with the extensions you need (e.g. ["com", "ca", "fr"]); without it, every extension Ex2 sells, which is a long list.
- **Quote moving a site to Ex2** (`tools.catalogue_quote_migration.get`): What moving a site to Ex2 costs (nothing: Ex2's team does it, free with a hosting plan), how long it takes (24 hours for a simple site, 48 at most), what moves (files, databases, email), what the team needs, what cannot move, and how to ask for it.
