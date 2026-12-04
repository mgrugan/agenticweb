# Six News Network

Cited, verification-labelled GTA VI answers from a fan-made, AI-disclosed news desk.

Hosted MCP server `https://snn.rendrr.app/mcp`, listed in the official MCP registry as `app.rendrr/snn`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search GTA VI answers** (`media.snn_search_answers.search`): Full-text search over SNN's published GTA VI answers (release date, platforms, price, editions, launch fixes...). Returns short answers with verification status and source citations. Follow up with get_answer for the full text.
- **Latest from the desk** (`media.snn_list_latest.get`): Newest SNN items: answers (with verification status) and published video segments, newest first.
- **Current Street Desk question** (`media.snn_get_street_question.get`): The question SNN is currently asking viewers on the Street Desk, when it closes, and where to answer (the human-only form at /submit).
- **SNN team** (`media.snn_list_team.get`): SNN's on-air team. All anchors are fictional AI-generated characters; each entry carries that disclosure.
- **Clip credits** (`media.snn_get_clip_credits.get`): Creator credits for community clips SNN has featured (creator handle, platform, original link). Filter by creator handle or clip URL.
- **SNN Breaking headlines** (`media.snn_list_breaking.get`): Latest SNN Breaking launch-desk items (GTA VI unlock times, file size, pre-load, patches, early issues), newest first. Each has a status (confirmed / reported / unconfirmed), citations and a link to the full answer page. Free: up to 5 items.
