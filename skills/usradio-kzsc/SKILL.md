# KZSC

The official website of KZSC: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://kzsc.org
- **API:** https://kzsc.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from KZSC

`media.usradio_kzsc_news.search` · `GET /posts` · passed 3/3 live tests, ~1089 ms

Latest news, announcements and notices published on the official website of KZSC, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_kzsc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of KZSC

`media.usradio_kzsc_pages.search` · `GET /pages` · passed 3/3 live tests, ~1105 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of KZSC.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_kzsc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of KZSC

`media.usradio_kzsc_search.search` · `GET /search` · passed 3/3 live tests, ~1749 ms

Search all news and pages on the official website of KZSC and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"interview"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usradio_kzsc_search.search",
  "inputs": {
    "search": "interview",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://kzsc.org.

