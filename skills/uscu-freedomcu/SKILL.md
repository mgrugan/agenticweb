# Freedom Credit Union

The official website of Freedom Credit Union (Provo, UT): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://freedomcu.com
- **API:** https://freedomcu.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Freedom Credit Union

`finance.uscu_freedomcu_news.search` · `GET /posts` · passed 3/3 live tests, ~1736 ms

Latest news, announcements and notices published on the official website of Freedom Credit Union (Provo, UT), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_freedomcu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Freedom Credit Union

`finance.uscu_freedomcu_pages.search` · `GET /pages` · passed 3/3 live tests, ~1101 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Freedom Credit Union (Provo, UT).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_freedomcu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Freedom Credit Union

`finance.uscu_freedomcu_search.search` · `GET /search` · passed 3/3 live tests, ~1243 ms

Search all news and pages on the official website of Freedom Credit Union (Provo, UT) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"expenses"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.uscu_freedomcu_search.search",
  "inputs": {
    "search": "expenses",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://freedomcu.com.
Publishes llms.txt.

