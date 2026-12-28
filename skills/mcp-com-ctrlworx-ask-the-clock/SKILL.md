# Ask the Clock (Ctrl Worx Watch List)

Live material weakness status and Clock figures for public companies, from their own SEC filings.

Hosted MCP server `https://ctrlworx.com/wp-json/ctrlworx/v1/ask-the-clock`, listed in the official MCP registry as `com.ctrlworx/ask-the-clock`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Look up a company on The Clock, by Ctrl Worx** (`tools.ask_the_clock_lookup_company.search`): Looks up one public company by ticker, full company name or SEC CIK number in The Clock, by Ctrl Worx, read live. Returns whether it is on record and whether it is on The Clock, its status, how long the material weakness has been open (years on The Clock and open-since date), the as-of date, its ctrlworx.com page and the SEC filing link. It matches on an exact ticker, CIK or full name. For any other input it returns a list of candidate companies, each with its CIK and status, and no single match.
- **Headline figures from The Clock** (`tools.ask_the_clock_clock_headline.get`): Returns the live headline figures from The Clock, by Ctrl Worx, with their as-of date: public companies on The Clock, how many have been open more than one and three years, and the full on-record count. Also returns the frozen October 2026 report figures with their own as-of date. Each figure comes with its as-of date.
