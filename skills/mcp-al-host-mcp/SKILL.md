# Host.al: .al domains and servers in Albania

Live .al domain checks from the largest .al registrar; server prices and help answers for Albania.

Hosted MCP server `https://host.al/mcp`, listed in the official MCP registry as `al.host/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Domain prices and rules** (`tools.mcp_get_domain_prices.get`): Registration and transfer prices (EUR) per extension, and who may register each .al extension (e.g. .al: anyone from any country; .com.al: Albanian companies or foreign brands via free local presence).
- **Hosting and server products** (`tools.mcp_list_products.get`): Host.al products with EUR prices, billing cycle, specs, location and order link: VPS (Tirana, Skopje, Kansas City), dedicated servers (Tirana, Skopje, Thessaloniki, Nuremberg, Kansas City), colocation in Tirana, IP transit 1/10 Gbps, free BGP session for your ASN, IPv4 lease, web hosting, SSL, Exchange e-mail.
- **Search the Host.al help centre** (`tools.mcp_search_help.search`): Answers from Host.al support (help centre): .al domains (registration, AKEP approval, transfers, EPP codes, owner changes), DNS and nameservers, web hosting (Plesk), email, SSL, VPS (VirtFusion panel, reinstall, SSH, traffic, IPs, port 25, BGP), dedicated servers (delivery, iDRAC/IPMI), colocation, billing and payments (Pago, PayPal, invoices, refunds) and account security (2FA). Returns the best matching questions with full answers and a link to each answer. Use it before telling a user to contact support.
- **Help centre topic** (`tools.mcp_get_help_topic.get`): All questions and answers of one help centre topic, or the list of topics when no topic is given. Topics: domains, dns-nameservers, hosting, email, ssl, vps, dedicated-servers, colocation, billing-payments, account-security, general.
- **About Host.al** (`tools.mcp_get_company_info.get`): Facts about Host.al: accreditation (AKEP, ICANN), number of .al domains, datacenter in Tirana, networks AS8553 and AS213683 and peering, locations, certifications, contact and support.
