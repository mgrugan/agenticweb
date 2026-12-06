# California Highway Patrol 11-99 Foundation

The official website of California Highway Patrol 11-99 Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://chp11-99.org
- **API:** https://chp11-99.org/wp-json/wp/v2
- **robots.txt:** 7 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from California Highway Patrol 11-99 Foundation

`social.usnonprofit_chp11_99_news.search` · `GET /posts` · passed 3/3 live tests, ~3598 ms

Latest news, announcements and notices published on the official website of California Highway Patrol 11-99 Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_chp11_99_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of California Highway Patrol 11-99 Foundation

`social.usnonprofit_chp11_99_pages.search` · `GET /pages` · passed 3/3 live tests, ~2249 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of California Highway Patrol 11-99 Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_chp11_99_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of California Highway Patrol 11-99 …

`social.usnonprofit_chp11_99_search.search` · `GET /search` · passed 3/3 live tests, ~826 ms

Search all news and pages on the official website of California Highway Patrol 11-99 Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"porsche"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_chp11_99_search.search",
  "inputs": {
    "search": "porsche",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://chp11-99.org.

