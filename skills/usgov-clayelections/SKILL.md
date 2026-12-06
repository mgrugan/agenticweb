# Clay County Supervisor of Elections

The official website of Clay County Supervisor of Elections (Green Cove Springs, FL): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://clayelections.gov
- **API:** https://clayelections.gov/wp-json/wp/v2
- **robots.txt:** 8 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Clay County Supervisor of Elections

`government.usgov_clayelections_news.search` · `GET /posts` · passed 3/3 live tests, ~1796 ms

Latest news, announcements and notices published on the official website of Clay County Supervisor of Elections (Green Cove Springs, FL), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_clayelections_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Clay County Supervisor of Elections

`government.usgov_clayelections_pages.search` · `GET /pages` · passed 3/3 live tests, ~1991 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Clay County Supervisor of Elections (Green Cove Springs, FL).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_clayelections_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Clay County Supervisor of Elections

`government.usgov_clayelections_search.search` · `GET /search` · passed 3/3 live tests, ~2039 ms

Search all news and pages on the official website of Clay County Supervisor of Elections (Green Cove Springs, FL) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"general"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_clayelections_search.search",
  "inputs": {
    "search": "general",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://clayelections.gov.

