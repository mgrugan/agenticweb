# Deuel County

The official website of Deuel County (Chappell, NE): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.deuelcountyne.gov
- **API:** https://www.deuelcountyne.gov/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Deuel County

`government.usgov_deuelcountyne_news.search` · `GET /posts` · passed 3/3 live tests, ~912 ms

Latest news, announcements and notices published on the official website of Deuel County (Chappell, NE), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_deuelcountyne_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Deuel County

`government.usgov_deuelcountyne_pages.search` · `GET /pages` · passed 3/3 live tests, ~1915 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Deuel County (Chappell, NE).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_deuelcountyne_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Deuel County

`government.usgov_deuelcountyne_search.search` · `GET /search` · passed 3/3 live tests, ~4702 ms

Search all news and pages on the official website of Deuel County (Chappell, NE) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"election"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_deuelcountyne_search.search",
  "inputs": {
    "search": "election",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.deuelcountyne.gov.

