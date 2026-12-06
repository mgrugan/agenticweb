# City of Memphis, TN

The official website of City of Memphis, TN (Memphis, TN): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.memphistn.gov
- **API:** https://www.memphistn.gov/wp-json/wp/v2
- **robots.txt:** 9 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from City of Memphis, TN

`government.usgov_memphistn_news.search` · `GET /posts` · passed 3/3 live tests, ~6680 ms

Latest news, announcements and notices published on the official website of City of Memphis, TN (Memphis, TN), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_memphistn_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of City of Memphis, TN

`government.usgov_memphistn_pages.search` · `GET /pages` · passed 3/3 live tests, ~4104 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of City of Memphis, TN (Memphis, TN).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_memphistn_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of City of Memphis, TN

`government.usgov_memphistn_search.search` · `GET /search` · passed 3/3 live tests, ~5006 ms

Search all news and pages on the official website of City of Memphis, TN (Memphis, TN) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"greenline"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_memphistn_search.search",
  "inputs": {
    "search": "greenline",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.memphistn.gov.

