# Allen County Children Services

The official website of Allen County Children Services (Lima, OH): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.allencountyohiocsb.gov
- **API:** https://www.allencountyohiocsb.gov/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Allen County Children Services

`government.usgov_allencountyohi_news.search` · `GET /posts` · passed 3/3 live tests, ~3809 ms

Latest news, announcements and notices published on the official website of Allen County Children Services (Lima, OH), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_allencountyohi_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Allen County Children Services

`government.usgov_allencountyohi_pages.search` · `GET /pages` · passed 3/3 live tests, ~1928 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Allen County Children Services (Lima, OH).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_allencountyohi_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Allen County Children Services

`government.usgov_allencountyohi_search.search` · `GET /search` · passed 3/3 live tests, ~3061 ms

Search all news and pages on the official website of Allen County Children Services (Lima, OH) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"thanksgiving"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_allencountyohi_search.search",
  "inputs": {
    "search": "thanksgiving",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.allencountyohiocsb.gov.

