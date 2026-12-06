# Bryant & Stratton College

The official website of Bryant & Stratton College: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.bryantstratton.edu
- **API:** https://www.bryantstratton.edu/wp-json/wp/v2
- **robots.txt:** 27 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Bryant & Stratton College

`social.usnonprofit_bryantst_news.search` · `GET /posts` · passed 3/3 live tests, ~691 ms

Latest news, announcements and notices published on the official website of Bryant & Stratton College, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_bryantst_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Bryant & Stratton College

`social.usnonprofit_bryantst_pages.search` · `GET /pages` · passed 3/3 live tests, ~1265 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Bryant & Stratton College.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_bryantst_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Bryant & Stratton College

`social.usnonprofit_bryantst_search.search` · `GET /search` · passed 3/3 live tests, ~2369 ms

Search all news and pages on the official website of Bryant & Stratton College and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"neighborhood"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_bryantst_search.search",
  "inputs": {
    "search": "neighborhood",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.bryantstratton.edu.
Publishes llms.txt.

