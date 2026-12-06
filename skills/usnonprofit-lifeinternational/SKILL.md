# Life International

The official website of Life International: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.lifeinternational.com
- **API:** https://www.lifeinternational.com/wp-json/wp/v2
- **robots.txt:** 5 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Life International

`social.usnonprofit_lifeinte_news.search` · `GET /posts` · passed 3/3 live tests, ~1797 ms

Latest news, announcements and notices published on the official website of Life International, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_lifeinte_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Life International

`social.usnonprofit_lifeinte_pages.search` · `GET /pages` · passed 3/3 live tests, ~1497 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Life International.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_lifeinte_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Life International

`social.usnonprofit_lifeinte_search.search` · `GET /search` · passed 3/3 live tests, ~1456 ms

Search all news and pages on the official website of Life International and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"switzerland"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_lifeinte_search.search",
  "inputs": {
    "search": "switzerland",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.lifeinternational.com.

