# Nebraska State Employees Credit Union

The official website of Nebraska State Employees Credit Union (Lincoln, NE): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://nsecu.org
- **API:** https://nsecu.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Nebraska State Employees Credit Union

`finance.uscu_nsecu_news.search` · `GET /posts` · passed 3/3 live tests, ~182 ms

Latest news, announcements and notices published on the official website of Nebraska State Employees Credit Union (Lincoln, NE), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_nsecu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Nebraska State Employees Credit Union

`finance.uscu_nsecu_pages.search` · `GET /pages` · passed 3/3 live tests, ~648 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Nebraska State Employees Credit Union (Lincoln, NE).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_nsecu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Nebraska State Employees Credit …

`finance.uscu_nsecu_search.search` · `GET /search` · passed 3/3 live tests, ~829 ms

Search all news and pages on the official website of Nebraska State Employees Credit Union (Lincoln, NE) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"members"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.uscu_nsecu_search.search",
  "inputs": {
    "search": "members",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://nsecu.org.

