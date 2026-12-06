# WHFB

The official website of WHFB: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://whfbradio.com
- **API:** https://whfbradio.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from WHFB

`media.usradio_whfbradio_news.search` · `GET /posts` · passed 3/3 live tests, ~4311 ms

Latest news, announcements and notices published on the official website of WHFB, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_whfbradio_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of WHFB

`media.usradio_whfbradio_pages.search` · `GET /pages` · passed 3/3 live tests, ~3783 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of WHFB.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_whfbradio_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of WHFB

`media.usradio_whfbradio_search.search` · `GET /search` · passed 3/3 live tests, ~4516 ms

Search all news and pages on the official website of WHFB and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"lubeznik"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usradio_whfbradio_search.search",
  "inputs": {
    "search": "lubeznik",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://whfbradio.com.

