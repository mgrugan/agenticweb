# Bradford Journal-Opinion

The official website of Bradford Journal-Opinion: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://jonews.com
- **API:** https://jonews.com/wp-json/wp/v2
- **robots.txt:** 5 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Bradford Journal-Opinion

`media.usnews_jonews_news.search` · `GET /posts` · passed 3/3 live tests, ~66 ms

Latest news, announcements and notices published on the official website of Bradford Journal-Opinion, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_jonews_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Bradford Journal-Opinion

`media.usnews_jonews_pages.search` · `GET /pages` · passed 3/3 live tests, ~58 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Bradford Journal-Opinion.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_jonews_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Bradford Journal-Opinion

`media.usnews_jonews_search.search` · `GET /search` · passed 3/3 live tests, ~107 ms

Search all news and pages on the official website of Bradford Journal-Opinion and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"resignations"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_jonews_search.search",
  "inputs": {
    "search": "resignations",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://jonews.com.

