# HaMitaperim · Israel tech meetups

Israel tech meetups, updated daily. Meetup and source suggestions go to human review.

Hosted MCP server `https://hamitaperim.com/mcp`, listed in the official MCP registry as `com.hamitaperim/meetups`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List upcoming meetups** (`tools.meetups_list_upcoming_meetups.get`): Upcoming tech meetups in Israel, soonest first. Upcoming only: for meetups that already happened, use search_meetups with period=past. In-person by default; mode=online for online sessions, mode=any for both (the site's main list). Use when=week for "what's on this week".
- **List topics** (`tools.meetups_list_topics.get`): Topic tags with how many upcoming in-person meetups each has, plus the number of online sessions. Pass a tag id to search_meetups.
- **List sources** (`tools.meetups_list_sources.get`): The public calendars, Meetup groups, Luma pages, conferences, venues and company event pages the list is updated from daily. Filter by kind or free text (name or topic).
