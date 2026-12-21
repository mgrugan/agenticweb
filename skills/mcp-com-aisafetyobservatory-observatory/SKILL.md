# AI Safety Observatory

Search AI-safety research works by topic, method, evidence type and date, with quoted passages.

Hosted MCP server `https://aisafetyobservatory.com/mcp`, listed in the official MCP registry as `com.aisafetyobservatory/observatory`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List topics** (`search.observatory_list_topics.get`): The 16 topics: slug, title, what each covers, its status (written summary or cited passages only), how many works it cites and how many are on record for it.
- **Get one topic** (`search.observatory_get_topic.get`): One topic in Markdown: its written summary where there is one, then the key passages it cites, each quoted word for word with its work, a link to the passage and a claim address.
- **How works are found and labelled** (`search.observatory_get_method.get`): How the Observatory finds, includes and labels works, one section at a time. Without section: the list of sections and the address of the open data.
