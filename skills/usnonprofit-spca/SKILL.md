# SPCA of Texas

The official website of SPCA of Texas: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.spca.org
- **API:** https://www.spca.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from SPCA of Texas

`social.usnonprofit_spca_news.search` · `GET /posts` · passed 3/3 live tests, ~1822 ms

Latest news, announcements and notices published on the official website of SPCA of Texas, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_spca_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of SPCA of Texas

`social.usnonprofit_spca_pages.search` · `GET /pages` · passed 3/3 live tests, ~1745 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of SPCA of Texas.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_spca_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of SPCA of Texas

`social.usnonprofit_spca_search.search` · `GET /search` · passed 3/3 live tests, ~1366 ms

Search all news and pages on the official website of SPCA of Texas and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"needs"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_spca_search.search",
  "inputs": {
    "search": "needs",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.spca.org.

