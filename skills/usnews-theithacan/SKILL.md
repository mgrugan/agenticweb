# The Ithacan

The official website of The Ithacan: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.theithacan.org
- **API:** https://www.theithacan.org/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Ithacan

`media.usnews_theithacan_news.search` · `GET /posts` · passed 3/3 live tests, ~1143 ms

Latest news, announcements and notices published on the official website of The Ithacan, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_theithacan_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Ithacan

`media.usnews_theithacan_pages.search` · `GET /pages` · passed 3/3 live tests, ~1462 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Ithacan.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_theithacan_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Ithacan

`media.usnews_theithacan_search.search` · `GET /search` · passed 3/3 live tests, ~3949 ms

Search all news and pages on the official website of The Ithacan and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"straight"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_theithacan_search.search",
  "inputs": {
    "search": "straight",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.theithacan.org.

