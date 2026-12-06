# Lake Point City Council

The official website of Lake Point City Council (Lake Point, UT): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://lakepoint.gov
- **API:** https://lakepoint.gov/wp-json/wp/v2
- **robots.txt:** 6 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Lake Point City Council

`government.usgov_lakepoint_news.search` · `GET /posts` · passed 3/3 live tests, ~4196 ms

Latest news, announcements and notices published on the official website of Lake Point City Council (Lake Point, UT), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_lakepoint_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Lake Point City Council

`government.usgov_lakepoint_pages.search` · `GET /pages` · passed 3/3 live tests, ~4104 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Lake Point City Council (Lake Point, UT).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_lakepoint_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Lake Point City Council

`government.usgov_lakepoint_search.search` · `GET /search` · passed 3/3 live tests, ~3527 ms

Search all news and pages on the official website of Lake Point City Council (Lake Point, UT) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"transportation"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_lakepoint_search.search",
  "inputs": {
    "search": "transportation",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://lakepoint.gov.

