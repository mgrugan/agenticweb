# Catch of a Lifetime

Plan outdoor outings with live conditions, and draft and promote outings as a host.

Hosted MCP server `https://catchofalifetime.com/mcp`, listed in the official MCP registry as `com.catchofalifetime/catch-of-a-lifetime`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Metro Launch Status** (`tools.catch_of_a_lifetime_metro_launch_status.get`): Live Catch of a Lifetime waitlist progress: how many people have joined in a metro versus the number needed to open it there. Omit metro for all tracked metros.
- **Compare Outdoor & Social Apps** (`tools.catch_of_a_lifetime_compare_apps.get`): Sourced side-by-side comparison of Catch of a Lifetime with another app (Tinder, Bumble, Hinge, Meetup, Strava, AllTrails, Timeleft, 222, Grass, BunchUps), including where the other app is the better choice. Omit competitor to list every comparison.
- **Get Waitlist Link** (`tools.catch_of_a_lifetime_get_waitlist_link.get`): Returns the link to join the Catch of a Lifetime waitlist (free for founding members), optionally crediting a friend's referral code. The person signs up themselves on the page; this tool does not collect email addresses.
