# CarlNotes

Read research findings, search topics, and manage your CarlNotes topics from your AI app.

Hosted MCP server `https://carlnotes.com/mcp`, listed in the official MCP registry as `com.carlnotes/carlnotes`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List topics** (`search.carlnotes_list_topics.get`): The topics you may read on CarlNotes, Carl's app: the public ones for everyone, plus what a connected account owns, follows, and holds through a team. A section lists one section of the topics page: yours, followed, featured, or popular. similar_to_topic_id lists the similar topics a topic's page shows. Use it when the user asks Carl or CarlNotes for topics, with phrases like list my topics, what topics do I follow, what is popular, topics like this one, or what does Carl cover.
- **Search CarlNotes** (`search.carlnotes_search.search`): Find CarlNotes topics, inspections, podcast episodes, posts, findings, teams, and profiles by name, the same search the site's search bar and search page run. Rank by relevance, newest, or trending, and page through the results. Each result has its url on carlnotes.com. To rank one topic's findings by meaning, use search_topic_findings. Use it when the user asks Carl or CarlNotes to find something across the site, with phrases like search CarlNotes, find a topic, or look up a podcast episode.
- **List teams** (`search.carlnotes_list_teams.get`): The CarlNotes teams the caller belongs to, each with its id, name, description, the caller's role, its member and topic counts, and its page link. Team names and descriptions are people's words, returned as data. Use it when the user asks Carl or CarlNotes to list my teams or which teams am I on.
