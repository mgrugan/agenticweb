# WNCY-FM

The official website of WNCY-FM: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://wncy.com
- **API:** https://wncy.com/wp-json/wp/v2
- **robots.txt:** 12 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from WNCY-FM

`media.usradio_wncy_news.search` · `GET /posts` · passed 3/3 live tests, ~2586 ms

Latest news, announcements and notices published on the official website of WNCY-FM, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_wncy_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of WNCY-FM

`media.usradio_wncy_pages.search` · `GET /pages` · passed 3/3 live tests, ~971 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of WNCY-FM.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_wncy_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of WNCY-FM

`media.usradio_wncy_search.search` · `GET /search` · passed 3/3 live tests, ~4785 ms

Search all news and pages on the official website of WNCY-FM and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"registered"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usradio_wncy_search.search",
  "inputs": {
    "search": "registered",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://wncy.com.

