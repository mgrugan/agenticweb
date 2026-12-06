# VTDigger

The official website of VTDigger: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://vtdigger.org
- **API:** https://vtdigger.org/wp-json/wp/v2
- **robots.txt:** 25 rules apply, crawl delay 600s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from VTDigger

`media.usnews_vtdigger_news.search` · `GET /posts` · passed 3/3 live tests, ~1395 ms

Latest news, announcements and notices published on the official website of VTDigger, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_vtdigger_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of VTDigger

`media.usnews_vtdigger_pages.search` · `GET /pages` · passed 3/3 live tests, ~327 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of VTDigger.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_vtdigger_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of VTDigger

`media.usnews_vtdigger_search.search` · `GET /search` · passed 3/3 live tests, ~1233 ms

Search all news and pages on the official website of VTDigger and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"vermont"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_vtdigger_search.search",
  "inputs": {
    "search": "vermont",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://vtdigger.org.

