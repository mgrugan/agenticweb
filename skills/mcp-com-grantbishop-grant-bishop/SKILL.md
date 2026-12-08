# Grant Bishop

Sealed, dated stock calls graded in public, with free data on United States companies.

Hosted MCP server `https://grantbishop.com/mcp`, listed in the official MCP registry as `com.grantbishop/grant-bishop`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Grant Bishop** (`finance.grant_bishop_search.search`): Search the published cards and notes by words in the headline, summary, company name or ticker. Returns up to 10 results, newest first among equal matches, each with an id to pass to fetch. An empty query returns the newest pieces.
- **List the cards** (`finance.grant_bishop_list_cards.get`): List every published card, newest first: the company, the call (higher or lower), the sealed price level, the sealing date, the review date and the link.
- **List the notes** (`finance.grant_bishop_list_notes.get`): List every published note, newest first: headline, one-line summary, publishing date and link.
- **Get the scorecard** (`finance.grant_bishop_get_scorecard.get`): Return the public scorecard as Markdown: every sealed call, what would prove it wrong, when it is graded and where the price stands at the latest official close. Wrong calls stay on it.
- **Get the House View** (`finance.grant_bishop_get_house_view.get`): Return the House View as Markdown: the publication's standing big-picture opinion on markets and what would change it.
- **Get the GB Adjusted Earnings Gap table** (`finance.grant_bishop_get_flattery_gap.get`): Return the GB Adjusted Earnings Gap table (formerly the flattery gap) as Markdown: for 32 large US companies, the company's own adjusted earnings per share beside a figure that keeps every operating cost in, from each company's SEC filings.
