# Divining

Search sermons by topic, passage or phrase across churches and traditions, with citations.

Hosted MCP server `https://app.divining.app/connector/mcp`, listed in the official MCP registry as `app.divining/churches`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find churches** (`search.churches_find_churches.search`): Find churches in the Divining sermon archive by name (or part of one), Divining church id, or website domain (e.g. "fusden.org"). Returns up to `limit` matches (max 50), most sermons first: id, name, denomination, website, number of archived sermons, and links. Pass an id to get_church for the full profile, or to search_sermons(church=...) to search one church's sermons.
- **Search sermons** (`search.churches_search_sermons.search`): Find past sermons that treat a topic, theme, Bible passage or phrase, across churches of many traditions. Use it to prepare a sermon or lesson (see how other preachers handled a theme), to research what congregations preach, or to find a quotation. query: words to look for, e.g. "forgiveness after betrayal", "Good Samaritan", "John 3:16". topic_id: an id from list_topics for precise topical matches. denomination: e.g. catholic, baptist, umc, episcopal, presbyterian, lutheran, uu, quaker, mennonite. church: a Divining church id, name or website domain (see find_churches). since_year: only sermo
- **List sermon topics** (`search.churches_list_topics.get`): Sermon topics Divining tags (e.g. forgiveness, grief, racial justice, stewardship), each with its id, group and how many sermons cover it. Filter with `query`. Pass an id to search_sermons(topic_id=...) for sermons that address that topic, with the minute it starts.
