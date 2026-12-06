# Lons Publishing ISBN

Official ISBN-13 under your own imprint, delivered by e-mail within 6 h in 18 languages.

Hosted MCP server `https://lons-isbn-mcp.padbor.workers.dev/mcp`, listed in the official MCP registry as `com.lonscloud/isbn`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **ISBN offer, packs and prices** (`tools.isbn_get_isbn_offer.get`): Returns the three ISBN packs (simple, barcode, premium) with prices in USD and FCFA (XOF), what each includes, delivery delay, payment methods, supported languages and contact.
- **Secure order link** (`tools.isbn_get_order_link.get`): Returns the secure page where the CUSTOMER pays for an ISBN pack. card = Stripe Checkout link; mobile_money = order page with the Mobile Money form. This tool never performs or initiates a payment and collects no payment data.
- **Book information required after payment** (`tools.isbn_get_required_book_info.get`): Lists the fields the customer fills in on the thank-you page after payment, so an agent can help prepare them in advance.
- **Frequently asked questions** (`tools.isbn_faq.get`): Answers common questions about the ISBN service. Optional keyword filter.
