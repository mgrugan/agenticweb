# The Michigan Every Three Weekly

The official website of The Michigan Every Three Weekly: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://everythreeweekly.com
- **API:** https://everythreeweekly.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Michigan Every Three Weekly

`media.usnews_everythreewee_news.search` · `GET /posts` · passed 3/3 live tests, ~123 ms

Latest news, announcements and notices published on the official website of The Michigan Every Three Weekly, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_everythreewee_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Michigan Every Three Weekly

`media.usnews_everythreewee_pages.search` · `GET /pages` · passed 3/3 live tests, ~118 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Michigan Every Three Weekly.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_everythreewee_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Michigan Every Three Weekly

`media.usnews_everythreewee_search.search` · `GET /search` · passed 3/3 live tests, ~428 ms

Search all news and pages on the official website of The Michigan Every Three Weekly and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"weekly"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_everythreewee_search.search",
  "inputs": {
    "search": "weekly",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://everythreeweekly.com.

