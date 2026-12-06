# The Berkshire Edge

The official website of The Berkshire Edge: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.theberkshireedge.com
- **API:** https://www.theberkshireedge.com/wp-json/wp/v2
- **robots.txt:** 10 rules apply, crawl delay 30s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Berkshire Edge

`media.usnews_theberkshiree_news.search` · `GET /posts` · passed 3/3 live tests, ~913 ms

Latest news, announcements and notices published on the official website of The Berkshire Edge, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_theberkshiree_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Berkshire Edge

`media.usnews_theberkshiree_pages.search` · `GET /pages` · passed 3/3 live tests, ~1423 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Berkshire Edge.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_theberkshiree_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Berkshire Edge

`media.usnews_theberkshiree_search.search` · `GET /search` · passed 3/3 live tests, ~5059 ms

Search all news and pages on the official website of The Berkshire Edge and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"reality"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_theberkshiree_search.search",
  "inputs": {
    "search": "reality",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.theberkshireedge.com.

