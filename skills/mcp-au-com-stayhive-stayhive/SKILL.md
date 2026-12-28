# StayHive

Search Australian holiday stays, check free nights, and get a quote and a link to the host's page.

Hosted MCP server `https://stayhive.com.au/api/mcp`, listed in the official MCP registry as `au.com.stayhive/stayhive`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search stays** (`search.stayhive_search_stays.search`): Search holiday rentals that Australian hosts list on StayHive, by place, dates and group size. Each result says whether the guest can book online (checkout_status online) or can only send the host an enquiry (checkout_status enquiry). With dates, the first 10 matches are checked against the calendar; get a quote to confirm. nightly_from_cents is in cents.
