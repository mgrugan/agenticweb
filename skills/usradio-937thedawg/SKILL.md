# WDGG

The official website of WDGG: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.937thedawg.com
- **API:** https://www.937thedawg.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from WDGG

`media.usradio_937thedawg_news.search` · `GET /posts` · passed 3/3 live tests, ~1514 ms

Latest news, announcements and notices published on the official website of WDGG, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_937thedawg_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of WDGG

`media.usradio_937thedawg_pages.search` · `GET /pages` · passed 3/3 live tests, ~2919 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of WDGG.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_937thedawg_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of WDGG

`media.usradio_937thedawg_search.search` · `GET /search` · passed 3/3 live tests, ~1969 ms

Search all news and pages on the official website of WDGG and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"christmas"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usradio_937thedawg_search.search",
  "inputs": {
    "search": "christmas",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.937thedawg.com.

