# KMOZ-FM

The official website of KMOZ-FM: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.themoose923.com
- **API:** https://www.themoose923.com/wp-json/wp/v2
- **robots.txt:** 12 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from KMOZ-FM

`media.usradio_themoose923_news.search` · `GET /posts` · passed 3/3 live tests, ~1115 ms

Latest news, announcements and notices published on the official website of KMOZ-FM, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_themoose923_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of KMOZ-FM

`media.usradio_themoose923_pages.search` · `GET /pages` · passed 3/3 live tests, ~1129 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of KMOZ-FM.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_themoose923_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of KMOZ-FM

`media.usradio_themoose923_search.search` · `GET /search` · passed 3/3 live tests, ~1069 ms

Search all news and pages on the official website of KMOZ-FM and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"homemade"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usradio_themoose923_search.search",
  "inputs": {
    "search": "homemade",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.themoose923.com.

