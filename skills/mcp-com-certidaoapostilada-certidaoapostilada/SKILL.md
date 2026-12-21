# Certidão Apostilada

Brazilian certidões and PF record with Hague apostille, from abroad: rules, price, order link.

Hosted MCP server `https://certidaoapostilada.com/mcp`, listed in the official MCP registry as `com.certidaoapostilada/certidaoapostilada`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **What a country asks for a Brazilian certidão** (`shopping.certidaoapostilada_get_brazilian_certificate_re.get`): Use this when a Brazilian abroad asks which certidão, which version (digital or paper original) or whether an apostille or translation is needed for a destination: Portugal residence (AIMA) or nationality, Italian citizenship, Spain, the US, Japan, the UK and Ireland, or another Hague country. Returns the destination's rules (version asked, validity, translation, a note, which authority says so, checked 2026-12-02), the version the site recommends and why, our all-in price and typical time for it, what the person must provide for each document, our guide with the sources, and the order link. F
- **Start a Brazilian certidão order** (`shopping.certidaoapostilada_start_brazilian_certificate.get`): Use this when the person is ready to order a Brazilian certidão, PF criminal record or apostille. Returns the order link with the document, destination, version and currency filled in, the price and the typical time. The page then asks for the record details (name, date, cartório city) and a card; nothing is created or charged by this call. Do not use only to compare prices: use quote_brazilian_certificate_apostille. Free; the order is from €25.
