# com.gocosmik/cosmik

Live space data for AI agents - rocket launches, ISS passes, launch news. Free, no auth.

Hosted MCP server `https://gocosmik.com/api/mcp`, listed in the official MCP registry as `com.gocosmik/cosmik`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Upcoming rocket launches** (`media.cosmik_get_next_launches.get`): Live schedule of upcoming orbital rocket launches (SpaceX, NASA, Rocket Lab, ULA, Arianespace, China…) with liftoff times (UTC), pads, status and a live-tracking link. Optionally filter by provider/rocket name.
- **ISS pass times for a location** (`media.cosmik_get_iss_passes.get`): When the International Space Station will pass over a location in the next 3 days: start time (UTC), maximum elevation, duration, and whether the pass is in a good viewing window (evening/pre-dawn). Provide a city name OR latitude+longitude.
- **Launch news & recaps** (`media.cosmik_get_launch_news.get`): Latest rocket-launch news articles (previews and post-launch recaps) from Cosmik, optionally filtered by a search term (mission, rocket, or provider name).
