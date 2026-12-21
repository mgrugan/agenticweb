# JigguJiggu

Compare US single-box and China sea or EMS rates to Korea and estimate buying fees by seller.

Hosted MCP server `https://www.jiggujiggu.com/mcp`, listed in the official MCP registry as `com.jiggujiggu.www/jiggujiggu`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **View forwarding and buying services** (`tools.jiggujiggu_get_shipping_guide.get`): JigguJiggu — List supported forwarding origins, assisted purchase regions and customer guides for delivery to Korea.
- **View base shipping rates** (`tools.jiggujiggu_get_shipping_rates.get`): JigguJiggu — Read base freight tables for new members, excluding parcel-specific surcharges.
- **View shipping restrictions** (`tools.jiggujiggu_get_shipping_restrictions.get`): JigguJiggu — Read service limits and common reasons forwarding or purchase requests may require review.
- **List forwarding centers** (`tools.jiggujiggu_list_forwarding_centers.get`): JigguJiggu — List warehouse locations. Members must sign in for the actual delivery address and mailbox.
- **View shipping service notices** (`tools.jiggujiggu_get_service_notices.get`): JigguJiggu — Read recent shipping service notices, including schedule changes, with links to the original notices.
