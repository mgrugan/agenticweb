# City of Mexico Beach

The official website of City of Mexico Beach (Mexico Beach, FL): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://mexicobeachfl.gov
- **API:** https://mexicobeachfl.gov/wp-json/wp/v2
- **robots.txt:** 6 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from City of Mexico Beach

`government.usgov_mexicobeachfl_news.search` · `GET /posts` · passed 3/3 live tests, ~5627 ms

Latest news, announcements and notices published on the official website of City of Mexico Beach (Mexico Beach, FL), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_mexicobeachfl_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of City of Mexico Beach

`government.usgov_mexicobeachfl_pages.search` · `GET /pages` · passed 3/3 live tests, ~1036 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of City of Mexico Beach (Mexico Beach, FL).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_mexicobeachfl_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of City of Mexico Beach

`government.usgov_mexicobeachfl_search.search` · `GET /search` · passed 3/3 live tests, ~1481 ms

Search all news and pages on the official website of City of Mexico Beach (Mexico Beach, FL) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"stormwater"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_mexicobeachfl_search.search",
  "inputs": {
    "search": "stormwater",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://mexicobeachfl.gov.

