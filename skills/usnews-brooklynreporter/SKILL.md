# Brooklyn Reporter

The official website of Brooklyn Reporter: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://brooklynreporter.com
- **API:** https://brooklynreporter.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Brooklyn Reporter

`media.usnews_brooklynrepor_news.search` · `GET /posts` · passed 3/3 live tests, ~1521 ms

Latest news, announcements and notices published on the official website of Brooklyn Reporter, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_brooklynrepor_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Brooklyn Reporter

`media.usnews_brooklynrepor_pages.search` · `GET /pages` · passed 3/3 live tests, ~620 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Brooklyn Reporter.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_brooklynrepor_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Brooklyn Reporter

`media.usnews_brooklynrepor_search.search` · `GET /search` · passed 3/3 live tests, ~1326 ms

Search all news and pages on the official website of Brooklyn Reporter and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"library"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_brooklynrepor_search.search",
  "inputs": {
    "search": "library",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://brooklynreporter.com.

