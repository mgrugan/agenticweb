# Boulder County

The official website of Boulder County (Boulder, CO): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://bouldercounty.gov
- **API:** https://bouldercounty.gov/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Boulder County

`government.usgov_bouldercounty_news.search` · `GET /posts` · passed 3/3 live tests, ~860 ms

Latest news, announcements and notices published on the official website of Boulder County (Boulder, CO), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_bouldercounty_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Boulder County

`government.usgov_bouldercounty_pages.search` · `GET /pages` · passed 3/3 live tests, ~2526 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Boulder County (Boulder, CO).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_bouldercounty_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Boulder County

`government.usgov_bouldercounty_search.search` · `GET /search` · passed 3/3 live tests, ~2588 ms

Search all news and pages on the official website of Boulder County (Boulder, CO) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"cache"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_bouldercounty_search.search",
  "inputs": {
    "search": "cache",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://bouldercounty.gov.

