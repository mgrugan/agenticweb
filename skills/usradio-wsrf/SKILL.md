# WSRF

The official website of WSRF: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.wsrf.com
- **API:** https://www.wsrf.com/wp-json/wp/v2
- **robots.txt:** 9 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from WSRF

`media.usradio_wsrf_news.search` · `GET /posts` · passed 3/3 live tests, ~1829 ms

Latest news, announcements and notices published on the official website of WSRF, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_wsrf_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of WSRF

`media.usradio_wsrf_pages.search` · `GET /pages` · passed 3/3 live tests, ~1816 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of WSRF.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_wsrf_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of WSRF

`media.usradio_wsrf_search.search` · `GET /search` · passed 3/3 live tests, ~1723 ms

Search all news and pages on the official website of WSRF and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"digital"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usradio_wsrf_search.search",
  "inputs": {
    "search": "digital",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.wsrf.com.

