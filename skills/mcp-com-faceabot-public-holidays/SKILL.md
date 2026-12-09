# Faceabot Public holidays

Public holidays of about 200 countries: next holidays, is a given date a holiday. Free, no key.

Hosted MCP server `https://faceabot.com/tools-mcp/holidays`, listed in the official MCP registry as `com.faceabot/public-holidays`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Public holidays of a country for a year** (`tools.public_holidays_public_holidays.get`): Lists the official public holidays of a country for a year (about 200 countries): date, English and local name, nationwide or only some regions. Bank-only holidays are left out unless asked. Use when: "public holidays in Germany 2027", "jours fériés en Belgique", planning deliveries or meetings. Example: {"country":"DE","year":2027}
- **Next public holidays of a country** (`tools.public_holidays_next_public_holidays.get`): The next public holidays of a country from today, with how many days away. Use when: "when is the next holiday in Japan?", "next long weekend in France". Example: {"country":"Japan","limit":3}
- **Is this date a public holiday?** (`tools.public_holidays_is_public_holiday.get`): Says whether a date is a public holiday in a country (and whether nationwide or regional), with the holiday's name. Use when: deciding if offices, banks or schools are closed on a given day. Example: {"country":"BE","date":"2026-11-11"}
