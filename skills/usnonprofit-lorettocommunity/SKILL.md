# Sisters of Loretto at the Foot of the Cross

The official website of Sisters of Loretto at the Foot of the Cross: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.lorettocommunity.org
- **API:** https://www.lorettocommunity.org/wp-json/wp/v2
- **robots.txt:** 5 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Sisters of Loretto at the Foot of the Cross

`social.usnonprofit_lorettoc_news.search` · `GET /posts` · passed 3/3 live tests, ~1564 ms

Latest news, announcements and notices published on the official website of Sisters of Loretto at the Foot of the Cross, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_lorettoc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Sisters of Loretto at the Foot of the C…

`social.usnonprofit_lorettoc_pages.search` · `GET /pages` · passed 3/3 live tests, ~1377 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Sisters of Loretto at the Foot of the Cross.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_lorettoc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Sisters of Loretto at the Foot o…

`social.usnonprofit_lorettoc_search.search` · `GET /search` · passed 3/3 live tests, ~3055 ms

Search all news and pages on the official website of Sisters of Loretto at the Foot of the Cross and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"stepping"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_lorettoc_search.search",
  "inputs": {
    "search": "stepping",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.lorettocommunity.org.

