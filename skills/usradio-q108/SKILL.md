# WCVQ

The official website of WCVQ: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.q108.com
- **API:** https://www.q108.com/wp-json/wp/v2
- **robots.txt:** 9 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from WCVQ

`media.usradio_q108_news.search` · `GET /posts` · passed 3/3 live tests, ~1024 ms

Latest news, announcements and notices published on the official website of WCVQ, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_q108_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of WCVQ

`media.usradio_q108_pages.search` · `GET /pages` · passed 3/3 live tests, ~1065 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of WCVQ.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_q108_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of WCVQ

`media.usradio_q108_search.search` · `GET /search` · passed 3/3 live tests, ~1089 ms

Search all news and pages on the official website of WCVQ and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"wonderland"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usradio_q108_search.search",
  "inputs": {
    "search": "wonderland",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.q108.com.

