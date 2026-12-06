# Snow Leopard Trust

The official website of Snow Leopard Trust: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.snowleopard.org
- **API:** https://www.snowleopard.org/wp-json/wp/v2
- **robots.txt:** 20 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Snow Leopard Trust

`social.usnonprofit_snowleop_news.search` · `GET /posts` · passed 3/3 live tests, ~462 ms

Latest news, announcements and notices published on the official website of Snow Leopard Trust, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_snowleop_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Snow Leopard Trust

`social.usnonprofit_snowleop_pages.search` · `GET /pages` · passed 3/3 live tests, ~477 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Snow Leopard Trust.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_snowleop_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Snow Leopard Trust

`social.usnonprofit_snowleop_search.search` · `GET /search` · passed 3/3 live tests, ~486 ms

Search all news and pages on the official website of Snow Leopard Trust and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"leopard"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_snowleop_search.search",
  "inputs": {
    "search": "leopard",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.snowleopard.org.
Publishes llms.txt.

