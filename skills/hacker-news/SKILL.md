# Hacker News

What the technology world is reading and discussing right now, and search across every Hacker News story.

- **Category:** media
- **Website:** https://hn.algolia.com/api
- **API:** https://hn.algolia.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Front page stories, or search stories

`media.hacker_news_stories.search` · `GET /api/v1/search` · passed 3/3 live tests, ~218 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `tags` | no | string |  |
| `query` | no | string |  |
| `hitsPerPage` | no | integer |  |

Example:

```json
{
  "action": "media.hacker_news_stories.search",
  "inputs": {}
}
```

## Site map

Crawled 1 page(s) on https://hn.algolia.com.

