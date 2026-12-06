# Institute of the Black World 21st Century

The official website of Institute of the Black World 21st Century: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://www.ibw21.org
- **API:** https://www.ibw21.org/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Institute of the Black World 21st Century

`business.usorg_ibw21_news.search` · `GET /posts` · passed 3/3 live tests, ~1719 ms

Latest news, announcements and notices published on the official website of Institute of the Black World 21st Century, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_ibw21_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Institute of the Black World 21st Century

`business.usorg_ibw21_pages.search` · `GET /pages` · passed 3/3 live tests, ~218 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Institute of the Black World 21st Century.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_ibw21_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Institute of the Black World 21s…

`business.usorg_ibw21_search.search` · `GET /search` · passed 3/3 live tests, ~935 ms

Search all news and pages on the official website of Institute of the Black World 21st Century and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"remember"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_ibw21_search.search",
  "inputs": {
    "search": "remember",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ibw21.org.

