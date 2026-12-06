# KARV

The official website of KARV: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://karvradio.com
- **API:** https://karvradio.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from KARV

`media.usradio_karvradio_news.search` · `GET /posts` · passed 3/3 live tests, ~1754 ms

Latest news, announcements and notices published on the official website of KARV, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_karvradio_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of KARV

`media.usradio_karvradio_pages.search` · `GET /pages` · passed 3/3 live tests, ~1057 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of KARV.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_karvradio_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of KARV

`media.usradio_karvradio_search.search` · `GET /search` · passed 3/3 live tests, ~2413 ms

Search all news and pages on the official website of KARV and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"trailer"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usradio_karvradio_search.search",
  "inputs": {
    "search": "trailer",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://karvradio.com.

