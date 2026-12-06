# Northern Star

The official website of Northern Star: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.northernstar.info
- **API:** https://www.northernstar.info/wp-json/wp/v2
- **robots.txt:** 3 rules apply, crawl delay 6s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Northern Star

`media.usnews_northernstar_news.search` · `GET /posts` · passed 3/3 live tests, ~362 ms

Latest news, announcements and notices published on the official website of Northern Star, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_northernstar_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Northern Star

`media.usnews_northernstar_pages.search` · `GET /pages` · passed 3/3 live tests, ~291 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Northern Star.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_northernstar_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Northern Star

`media.usnews_northernstar_search.search` · `GET /search` · passed 3/3 live tests, ~2113 ms

Search all news and pages on the official website of Northern Star and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"huskies"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_northernstar_search.search",
  "inputs": {
    "search": "huskies",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.northernstar.info.

