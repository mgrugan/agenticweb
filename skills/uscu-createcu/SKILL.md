# Create Credit Union

The official website of Create Credit Union (Las Vegas, NV): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.createcu.org
- **API:** https://www.createcu.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Create Credit Union

`finance.uscu_createcu_news.search` · `GET /posts` · passed 3/3 live tests, ~3093 ms

Latest news, announcements and notices published on the official website of Create Credit Union (Las Vegas, NV), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_createcu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Create Credit Union

`finance.uscu_createcu_pages.search` · `GET /pages` · passed 3/3 live tests, ~2938 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Create Credit Union (Las Vegas, NV).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_createcu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Create Credit Union

`finance.uscu_createcu_search.search` · `GET /search` · passed 3/3 live tests, ~2486 ms

Search all news and pages on the official website of Create Credit Union (Las Vegas, NV) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"business"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.uscu_createcu_search.search",
  "inputs": {
    "search": "business",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.createcu.org.
Publishes llms.txt.

