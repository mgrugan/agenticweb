# HourSaved

Free ready-to-send customer messages, real owner stories and AI guides for small businesses.

Hosted MCP server `https://hoursaved.com/mcp`, listed in the official MCP registry as `com.hoursaved/hoursaved`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a customer-message prompt** (`tools.hoursaved_find_messages.search`): Search HourSaved's ready-to-send customer messages for small businesses by situation, for example "dog walking client cancelled last minute", "raise my prices", "client hasn't paid the invoice" or "angry one-star review". Optionally narrow to one kind of business. Returns up to 8 matches with their ids and page links.
- **Find real owner stories** (`tools.hoursaved_find_owner_stories.search`): Search summaries of real moments small business owners described in public (podcasts, blogs, forums), checked against the source. Returns titles, short summaries, dates, HourSaved story links and original source links. Does not return message drafts.
- **Find a step-by-step AI guide** (`tools.hoursaved_find_guides.search`): Search HourSaved's free step-by-step guides for using AI on small business office work (email, customers, scheduling, money, planning, team, marketing). Returns titles, short summaries and links.
