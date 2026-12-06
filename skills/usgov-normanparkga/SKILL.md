# City of Norman Park

The official website of City of Norman Park (Norman Park, GA): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://normanparkga.gov
- **API:** https://normanparkga.gov/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from City of Norman Park

`government.usgov_normanparkga_news.search` · `GET /posts` · passed 3/3 live tests, ~739 ms

Latest news, announcements and notices published on the official website of City of Norman Park (Norman Park, GA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_normanparkga_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of City of Norman Park

`government.usgov_normanparkga_pages.search` · `GET /pages` · passed 3/3 live tests, ~311 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of City of Norman Park (Norman Park, GA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_normanparkga_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of City of Norman Park

`government.usgov_normanparkga_search.search` · `GET /search` · passed 3/3 live tests, ~266 ms

Search all news and pages on the official website of City of Norman Park (Norman Park, GA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"designation"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_normanparkga_search.search",
  "inputs": {
    "search": "designation",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://normanparkga.gov.

