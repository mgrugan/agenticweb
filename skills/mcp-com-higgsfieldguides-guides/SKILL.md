# Higgsfield News & Guide (unofficial)

Unofficial Higgsfield guides and news as markdown: plans, credits, models and weekly updates.

Hosted MCP server `https://higgsfieldguides.com/mcp`, listed in the official MCP registry as `com.higgsfieldguides/guides`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get site info** (`media.guides_get_site_info.get`): Site name, description, topics, ownership, independence and affiliate/referral disclosure, contact and discovery URLs.
- **List sections** (`media.guides_list_sections.get`): The site's main sections (from its header navigation and folders) with landing URL and page count.
- **List articles** (`media.guides_list_articles.get`): List pages/articles with title, URL, section, category and dates. Optionally filter by section (name from list_sections, or a category label) and/or a query matched against title, description and keywords.
- **Search** (`media.guides_search.search`): Keyword search across titles, descriptions, declared keywords and page text. Returns ranked pages with a snippet.
- **Get SEO keywords** (`media.guides_get_seo_keywords.get`): Target keywords per page exactly as declared by the site: the news articles' front-matter 'keywords:' and, where the site has one, content/seo/topic-map.md (target query, intent, priority, status). Pages without declared keywords are not listed unless include_undeclared is true.
