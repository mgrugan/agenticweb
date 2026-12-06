# KLIN

The official website of KLIN: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://klin.com
- **API:** https://klin.com/wp-json/wp/v2
- **robots.txt:** 12 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from KLIN

`media.usradio_klin_news.search` · `GET /posts` · passed 3/3 live tests, ~1144 ms

Latest news, announcements and notices published on the official website of KLIN, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_klin_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of KLIN

`media.usradio_klin_pages.search` · `GET /pages` · passed 3/3 live tests, ~1715 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of KLIN.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_klin_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of KLIN

`media.usradio_klin_search.search` · `GET /search` · passed 3/3 live tests, ~3046 ms

Search all news and pages on the official website of KLIN and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"sportsbook"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usradio_klin_search.search",
  "inputs": {
    "search": "sportsbook",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://klin.com.

