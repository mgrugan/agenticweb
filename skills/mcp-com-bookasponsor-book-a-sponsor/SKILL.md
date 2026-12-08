# Book a Sponsor

Find brands that already sponsor newsletters like yours, with sponsorship rates.

Hosted MCP server `https://bookasponsor.com/mcp`, listed in the official MCP registry as `com.bookasponsor/book-a-sponsor`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List brands sponsoring newsletters** (`media.book_a_sponsor_list_brands_sponsoring_newsl.get`): Use this when someone asks which companies or brands sponsor newsletters, overall or in a topic such as AI, finance or marketing. Returns the brands seen in the most newsletters in the last 12 months, mostly read from published issues.
- **Get newsletter sponsorship rates** (`media.book_a_sponsor_get_newsletter_sponsorship_r.get`): Use this when someone asks how much to charge for a newsletter sponsorship or what newsletters charge for an ad. Returns the median price newsletters list for the main sponsor slot of one issue, by list size, read from their own advertise pages.
- **Find newsletters, YouTube channels and podcasts to sponsor** (`media.book_a_sponsor_find_creators_to_sponsor.search`): Use this when a marketer, founder or media buyer asks which newsletters, YouTube channels or podcasts they should sponsor in a category (such as AI, tech, business, finance or marketing), or which creators have run ads for a specific brand. Returns active creators observed running paid sponsorships in the last 90 days, with their recent sponsors and public media kit URLs.
