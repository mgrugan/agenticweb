# The Battalion

The official website of The Battalion: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://thebatt.com
- **API:** https://thebatt.com/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 6s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Battalion

`media.usnews_thebatt_news.search` · `GET /posts` · passed 3/3 live tests, ~717 ms

Latest news, announcements and notices published on the official website of The Battalion, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_thebatt_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Battalion

`media.usnews_thebatt_pages.search` · `GET /pages` · passed 3/3 live tests, ~228 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Battalion.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_thebatt_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Battalion

`media.usnews_thebatt_search.search` · `GET /search` · passed 3/3 live tests, ~1346 ms

Search all news and pages on the official website of The Battalion and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"grueling"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_thebatt_search.search",
  "inputs": {
    "search": "grueling",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://thebatt.com.

