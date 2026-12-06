# The Daily Texan

The official website of The Daily Texan: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.thedailytexan.com
- **API:** https://www.thedailytexan.com/wp-json/wp/v2
- **robots.txt:** 3 rules apply, crawl delay 6s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Daily Texan

`media.usnews_thedailytexan_news.search` · `GET /posts` · passed 3/3 live tests, ~973 ms

Latest news, announcements and notices published on the official website of The Daily Texan, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_thedailytexan_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Daily Texan

`media.usnews_thedailytexan_pages.search` · `GET /pages` · passed 3/3 live tests, ~291 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Daily Texan.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_thedailytexan_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Daily Texan

`media.usnews_thedailytexan_search.search` · `GET /search` · passed 3/3 live tests, ~2582 ms

Search all news and pages on the official website of The Daily Texan and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"comics"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_thedailytexan_search.search",
  "inputs": {
    "search": "comics",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.thedailytexan.com.

