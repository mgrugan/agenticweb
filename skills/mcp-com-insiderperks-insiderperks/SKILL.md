# Insider Perks

Campground, RV park and glamping intelligence: CampVantage plans, park records, Perky answers.

Hosted MCP server `https://insiderperks.com/mcp`, listed in the official MCP registry as `com.insiderperks/insiderperks`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search insiderperks.com** (`tools.insiderperks_search_insiderperks.search`): Find pages on insiderperks.com (products, plans, services, research, legal pages, blog articles) by words. Returns titles, URLs and descriptions, best match first.
- **CampVantage plans and prices** (`tools.insiderperks_get_plans.get`): CampVantage plans per park (Free, Essentials, Performance, Advantage): monthly and yearly prices, what each includes, who it is for, and how to start.
- **Blog articles** (`tools.insiderperks_list_articles.get`): Articles from The Outdoor Hospitality Innovator, the Insider Perks blog, newest first, optionally for one topic or matching words.
- **Reach Insider Perks** (`tools.insiderperks_get_contact.get`): Phone numbers, email, addresses and the page to book a 15-minute call with the Insider Perks team.
- **Find a park in the public record** (`tools.insiderperks_find_park.search`): Find a campground, RV park or glamping resort in the United States or Canada by name or town. Returns park ids for get_park_record and start_signup.
- **Open times for a 15-minute call** (`tools.insiderperks_get_open_times.get`): Open times for a 15-minute Google Meet call with the Insider Perks team, checked live against the calendar, in the time zone you give.
