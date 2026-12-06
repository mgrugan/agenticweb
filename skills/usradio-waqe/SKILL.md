# WAQE

The official website of WAQE: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://waqe.com
- **API:** https://waqe.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from WAQE

`media.usradio_waqe_news.search` · `GET /posts` · passed 3/3 live tests, ~3174 ms

Latest news, announcements and notices published on the official website of WAQE, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_waqe_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of WAQE

`media.usradio_waqe_pages.search` · `GET /pages` · passed 3/3 live tests, ~3161 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of WAQE.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_waqe_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of WAQE

`media.usradio_waqe_search.search` · `GET /search` · passed 3/3 live tests, ~3177 ms

Search all news and pages on the official website of WAQE and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"standard"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usradio_waqe_search.search",
  "inputs": {
    "search": "standard",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://waqe.com.

