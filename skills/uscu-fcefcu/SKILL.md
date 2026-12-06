# Farm Credit Employees Credit Union

The official website of Farm Credit Employees Credit Union (Saint Paul, MN): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://fcefcu.com
- **API:** https://fcefcu.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Farm Credit Employees Credit Union

`finance.uscu_fcefcu_news.search` · `GET /posts` · passed 3/3 live tests, ~3074 ms

Latest news, announcements and notices published on the official website of Farm Credit Employees Credit Union (Saint Paul, MN), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_fcefcu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Farm Credit Employees Credit Union

`finance.uscu_fcefcu_pages.search` · `GET /pages` · passed 3/3 live tests, ~2390 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Farm Credit Employees Credit Union (Saint Paul, MN).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_fcefcu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Farm Credit Employees Credit Union

`finance.uscu_fcefcu_search.search` · `GET /search` · passed 3/3 live tests, ~2013 ms

Search all news and pages on the official website of Farm Credit Employees Credit Union (Saint Paul, MN) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"promotion"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.uscu_fcefcu_search.search",
  "inputs": {
    "search": "promotion",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://fcefcu.com.

