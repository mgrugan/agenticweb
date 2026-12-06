# Notre Dame Credit Union

The official website of Notre Dame Credit Union (Notre Dame, IN): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://notredamefcu.com
- **API:** https://notredamefcu.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Notre Dame Credit Union

`finance.uscu_notredamefcu_news.search` · `GET /posts` · passed 3/3 live tests, ~511 ms

Latest news, announcements and notices published on the official website of Notre Dame Credit Union (Notre Dame, IN), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_notredamefcu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Notre Dame Credit Union

`finance.uscu_notredamefcu_pages.search` · `GET /pages` · passed 3/3 live tests, ~387 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Notre Dame Credit Union (Notre Dame, IN).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_notredamefcu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Notre Dame Credit Union

`finance.uscu_notredamefcu_search.search` · `GET /search` · passed 3/3 live tests, ~97 ms

Search all news and pages on the official website of Notre Dame Credit Union (Notre Dame, IN) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"holiday"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.uscu_notredamefcu_search.search",
  "inputs": {
    "search": "holiday",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://notredamefcu.com.

