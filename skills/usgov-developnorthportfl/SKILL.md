# City of North Port Economic Development Division

The official website of City of North Port Economic Development Division (North Port, FL): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://developnorthportfl.gov
- **API:** https://developnorthportfl.gov/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from City of North Port Economic Development Di…

`government.usgov_developnorthpo_news.search` · `GET /posts` · passed 3/3 live tests, ~1826 ms

Latest news, announcements and notices published on the official website of City of North Port Economic Development Division (North Port, FL), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_developnorthpo_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of City of North Port Economic Development…

`government.usgov_developnorthpo_pages.search` · `GET /pages` · passed 3/3 live tests, ~5133 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of City of North Port Economic Development Division (North Port, FL).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_developnorthpo_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of City of North Port Economic Deve…

`government.usgov_developnorthpo_search.search` · `GET /search` · passed 3/3 live tests, ~1517 ms

Search all news and pages on the official website of City of North Port Economic Development Division (North Port, FL) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"opportunity"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_developnorthpo_search.search",
  "inputs": {
    "search": "opportunity",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://developnorthportfl.gov.

