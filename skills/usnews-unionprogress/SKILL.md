# Pittsburgh Union Progress

The official website of Pittsburgh Union Progress: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.unionprogress.com
- **API:** https://www.unionprogress.com/wp-json/wp/v2
- **robots.txt:** 6 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Pittsburgh Union Progress

`media.usnews_unionprogress_news.search` · `GET /posts` · passed 3/3 live tests, ~159 ms

Latest news, announcements and notices published on the official website of Pittsburgh Union Progress, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_unionprogress_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Pittsburgh Union Progress

`media.usnews_unionprogress_pages.search` · `GET /pages` · passed 3/3 live tests, ~126 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Pittsburgh Union Progress.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_unionprogress_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Pittsburgh Union Progress

`media.usnews_unionprogress_search.search` · `GET /search` · passed 3/3 live tests, ~1355 ms

Search all news and pages on the official website of Pittsburgh Union Progress and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"heartfelt"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_unionprogress_search.search",
  "inputs": {
    "search": "heartfelt",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.unionprogress.com.

