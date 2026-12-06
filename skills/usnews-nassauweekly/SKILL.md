# Nassau Weekly

The official website of Nassau Weekly: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://nassauweekly.com
- **API:** https://nassauweekly.com/wp-json/wp/v2
- **robots.txt:** 8 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Nassau Weekly

`media.usnews_nassauweekly_news.search` · `GET /posts` · passed 3/3 live tests, ~3729 ms

Latest news, announcements and notices published on the official website of Nassau Weekly, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_nassauweekly_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Nassau Weekly

`media.usnews_nassauweekly_pages.search` · `GET /pages` · passed 3/3 live tests, ~1727 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Nassau Weekly.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_nassauweekly_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Nassau Weekly

`media.usnews_nassauweekly_search.search` · `GET /search` · passed 3/3 live tests, ~1728 ms

Search all news and pages on the official website of Nassau Weekly and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"letter"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_nassauweekly_search.search",
  "inputs": {
    "search": "letter",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://nassauweekly.com.

