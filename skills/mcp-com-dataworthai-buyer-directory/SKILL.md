# DataWorth AI: AI data buyer directory

Search 33 AI data buyers and check which programs' published rules a company meets. Read-only.

Hosted MCP server `https://dataworthai.com/mcp`, listed in the official MCP registry as `com.dataworthai/buyer-directory`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search AI data buyers** (`search.buyer_directory_search_buyers.search`): Search DataWorth AI's directory of companies and programs that license a business's operating records (email, chat, files, CRM, code, CAD) to AI developers. Facts come from each company's own site; payouts are quoted in its own words and are not offers. Results are alphabetical (or by text relevance when a query is given), never by referral fee. Use this to list or compare buyers; to compare one company's facts with programs' eligibility rules, use check_fit.
- **List buyer situations** (`search.buyer_directory_list_situations.get`): The directory's situation lists (closed or winding-down companies, under 30 employees, outside the US, source code, engineering/CAD, professional services) with the buyers in each and the page link.
- **Check which buyers a company fits** (`search.buyer_directory_check_fit.get`): Use when someone asks whether a specific company qualifies to license its records to AI data buyers. Compares the company's industry, size, years, country, status and number of business systems with the published eligibility rules of every buyer in DataWorth AI's directory that publishes clear rules (programs DataWorth AI works with and buyers it has no relationship with alike, using the same rules as DataWorth AI's quiz for the former). Returns one row per buyer, ordered by fit and then alphabetically: meets / does not meet / needs more info, reasons quoted from that buyer's own wording, Data
- **Directory changelog** (`search.buyer_directory_get_changelog.get`): What changed in the buyer directory and when (newest first), plus what was left out and why.
