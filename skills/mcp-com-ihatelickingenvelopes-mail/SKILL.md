# I Hate Licking Envelopes

You write it, we mail it. No account, no licking envelopes. Print & mail USPS snail mail, Certified.

Hosted MCP server `https://ihatelickingenvelopes.com/mcp`, listed in the official MCP registry as `com.ihatelickingenvelopes/mail`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get a mailing price** (`tools.mail_get_mail_quote.get`): Get the flat price, page limit and mailing time for sending a paper letter by USPS through ihatelickingenvelopes.com. No account required. Services: 'letter' = USPS First-Class Mail, $5 for 1-5 pages or $10 for 6-40 pages (flat 9x12 envelope), chosen automatically from the page count; 'certified' = USPS Certified Mail with a tracking number, $15 with electronic return receipt or $20 with a physical green card, 1-10 pages, optional First-Class copy +$5. Pass letter_text to count pages. Creates nothing and charges nothing. US addresses only.
