# Dom Kozak: pDOOH and Built for MENA

Search Dom Kozak's Built for MENA podcast and pDOOH 101/201 lessons, with quotes and source links.

Hosted MCP server `https://mcp.domkozak.com/mcp`, listed in the official MCP registry as `com.domkozak/knowledge`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the Built for MENA podcast** (`media.knowledge_search_podcast.search`): Full-text search over Built for MENA episode transcripts. Returns up to `limit` (max 10) passages of about 120 words, each with episode number, title, guest, timestamp (mm:ss in the published audio), episode link and speaker. Speaker is named only when the voice match is certain; otherwise it is "" and speaker_note says "speaker not confirmed: Dom Kozak (host) or <guest>".
- **List Built for MENA episodes** (`media.knowledge_list_episodes.get`): Every published Built for MENA episode (trailer excluded), newest first, with number, title, guest, company, release date, length, link and whether its transcript is searchable yet.
- **Explain a pDOOH concept from Dom Kozak's lessons** (`media.knowledge_explain_pdooh.get`): Plain-English explanations of programmatic digital out of home (pDOOH) from Dom Kozak's released pDOOH 101 and 201 lessons. Returns up to `limit` (max 10) passages with series (101/201), episode, lesson title, hook, airDate, the relevant lesson text and the lesson URL on domkozak.com.
- **List Dom Kozak's pDOOH lessons** (`media.knowledge_list_lessons.get`): Released pDOOH 101 and 201 lessons, in order, with series, episode, title, hook, airDate and URL.
