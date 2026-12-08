# Date Calculator

Count days between dates, add or subtract dates, and look up public holidays by country.

Hosted MCP server `https://mcp.onlinealarmkur.com/`, listed in the official MCP registry as `com.onlinealarmkur/date-calculator-mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find countries and regions** (`tools.date_calculator_mcp_list_locations.get`): Use to find a country code, the years that a holiday calendar covers, or the exact region codes of a country before you set region. It returns no holidays; get_holidays does that. Without country, returns a compact list of all supported countries: for each one its code, English name, the years of its national calendar, whether it has regions and how many. That list is about 40,000 characters, so skip it if you know the country code. With country, returns that one country, and also the code, name and years of each region and the languages of the holiday names. A country that is not supported is
