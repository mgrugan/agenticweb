# The Paisano

The official website of The Paisano: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.paisano-online.com
- **API:** https://www.paisano-online.com/wp-json/wp/v2
- **robots.txt:** 3 rules apply, crawl delay 6s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Paisano

`media.usnews_paisano_onlin_news.search` · `GET /posts` · passed 3/3 live tests, ~281 ms

Latest news, announcements and notices published on the official website of The Paisano, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_paisano_onlin_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Paisano

`media.usnews_paisano_onlin_pages.search` · `GET /pages` · passed 3/3 live tests, ~244 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Paisano.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_paisano_onlin_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Paisano

`media.usnews_paisano_onlin_search.search` · `GET /search` · passed 3/3 live tests, ~1705 ms

Search all news and pages on the official website of The Paisano and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"conversion"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_paisano_onlin_search.search",
  "inputs": {
    "search": "conversion",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.paisano-online.com.

