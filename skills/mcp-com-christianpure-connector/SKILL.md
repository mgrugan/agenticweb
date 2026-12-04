# Christian Pure

Read-only lookup of articles, prayers, Bible verses and courses. No account. Run by Christian Pure.

Hosted MCP server `https://christianpure.com/wp-json/christianpure-connector/v1/mcp`, listed in the official MCP registry as `com.christianpure/connector`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search articles** (`search.connector_search_articles.search`): Search Christian Pure's library of more than 2,900 articles on prayer, Bible verses, Bible study, the meaning of names in the Bible, church history, marriage, parenting and questions of faith. Pass a few plain keywords, for example "anxiety", "Nathan name meaning" or "unforgivable sin". Returns up to 10 articles, each with a title, a short excerpt, summary points, an image and a link to the full article on christianpure.com.
- **List topics** (`search.connector_list_topics.get`): List the subjects Christian Pure writes about, with the number of articles in each and a link to browse them. The slugs work as the topic filter in search_articles.
- **List courses** (`search.connector_list_courses.get`): List Christian Pure's online courses, with a description, the number of lessons and a link to each course.
- **Get the Sunday Letter** (`search.connector_get_newsletter.get`): Describe The Sunday Letter, Christian Pure's free weekly email, and give the link to sign up.
