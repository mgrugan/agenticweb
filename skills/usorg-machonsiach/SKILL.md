# Machon Siach

The official website of Machon Siach: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://machonsiach.org
- **API:** https://machonsiach.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Machon Siach

`business.usorg_machonsiach_news.search` · `GET /posts` · passed 3/3 live tests, ~630 ms

Latest news, announcements and notices published on the official website of Machon Siach, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_machonsiach_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Machon Siach

`business.usorg_machonsiach_pages.search` · `GET /pages` · passed 3/3 live tests, ~1228 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Machon Siach.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_machonsiach_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Machon Siach

`business.usorg_machonsiach_search.search` · `GET /search` · passed 3/3 live tests, ~1315 ms

Search all news and pages on the official website of Machon Siach and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"creation"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_machonsiach_search.search",
  "inputs": {
    "search": "creation",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://machonsiach.org.

