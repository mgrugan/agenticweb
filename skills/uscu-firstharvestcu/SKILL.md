# First Harvest Credit Union

The official website of First Harvest Credit Union (Deptford, NJ): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://firstharvestcu.com
- **API:** https://firstharvestcu.com/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from First Harvest Credit Union

`finance.uscu_firstharvestcu_news.search` · `GET /posts` · passed 3/3 live tests, ~4045 ms

Latest news, announcements and notices published on the official website of First Harvest Credit Union (Deptford, NJ), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_firstharvestcu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of First Harvest Credit Union

`finance.uscu_firstharvestcu_pages.search` · `GET /pages` · passed 3/3 live tests, ~3185 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of First Harvest Credit Union (Deptford, NJ).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_firstharvestcu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of First Harvest Credit Union

`finance.uscu_firstharvestcu_search.search` · `GET /search` · passed 3/3 live tests, ~3178 ms

Search all news and pages on the official website of First Harvest Credit Union (Deptford, NJ) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"recognized"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.uscu_firstharvestcu_search.search",
  "inputs": {
    "search": "recognized",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://firstharvestcu.com.

