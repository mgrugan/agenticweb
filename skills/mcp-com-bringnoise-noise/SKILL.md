# Noise

Search podcast transcripts, topics and trends; read shows, episodes and guests. Read-only, no key.

Hosted MCP server `https://api.bringnoise.com/mcp`, listed in the official MCP registry as `com.bringnoise/noise`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Noise** (`media.noise_search.search`): Search podcasts for a question, a subject or a name: moments that were said in episodes, whole episodes, shows and the people heard on them. Returns results with an id for fetch, a title and the page to cite; a moment's page plays from that second. To filter by show, episode, speaker or time, use search_transcripts.
- **Search podcast transcripts** (`media.noise_search_transcripts.search`): Find moments in podcast episodes where something was said, by words and by meaning, across every show or inside one show or episode. Returns who said it (name and host/guest role when known), the show and episode, the exact second, the line, a link that plays from that moment and a cite line. Best matches first. Machine-written transcripts.
- **List podcast shows** (`media.noise_list_shows.get`): Shows on Noise, optionally filtered by a word in the name, tagline, category, topics or host names. Each comes with its newest episode and a page link. Up to 60 shows.
- **Search people heard on podcasts** (`media.noise_search_people.search`): Hosts and guests who speak on shows on Noise: name, one-line headline, the shows they are heard on, how many episodes, when last heard, and their person page.
- **Get the Noise catalog summary** (`media.noise_get_catalog_summary.get`): How much Noise has transcribed right now: episodes, transcript lines and shows, with episodes per show and links. Use it to tell whether a show is covered before searching.
- **List podcast topics** (`media.noise_list_topics.get`): What podcasts are discussing: topics grouped by pillar (science, business, politics and more), each with how many episodes and shows covered it in the last 180 days, a 12-week line (distinct shows per week, never raw mentions) and its best recent moment. Also the topics most discussed this week and the stories rising now. Only topics with enough checked evidence are listed.
