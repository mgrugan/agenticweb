# Legislative Gazette

The official website of Legislative Gazette: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.legislativegazette.com
- **API:** https://www.legislativegazette.com/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 6s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Legislative Gazette

`media.usnews_legislativega_news.search` · `GET /posts` · passed 3/3 live tests, ~175 ms

Latest news, announcements and notices published on the official website of Legislative Gazette, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_legislativega_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Legislative Gazette

`media.usnews_legislativega_pages.search` · `GET /pages` · passed 3/3 live tests, ~211 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Legislative Gazette.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_legislativega_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Legislative Gazette

`media.usnews_legislativega_search.search` · `GET /search` · passed 3/3 live tests, ~335 ms

Search all news and pages on the official website of Legislative Gazette and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"stewart"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_legislativega_search.search",
  "inputs": {
    "search": "stewart",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.legislativegazette.com.

