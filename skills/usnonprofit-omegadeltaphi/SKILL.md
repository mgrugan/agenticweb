# Omega Delta Phi

The official website of Omega Delta Phi: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.omegadeltaphi.com
- **API:** https://www.omegadeltaphi.com/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 20s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Omega Delta Phi

`social.usnonprofit_omegadel_news.search` · `GET /posts` · passed 3/3 live tests, ~2842 ms

Latest news, announcements and notices published on the official website of Omega Delta Phi, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_omegadel_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Omega Delta Phi

`social.usnonprofit_omegadel_search.search` · `GET /search` · passed 3/3 live tests, ~380 ms

Search all news and pages on the official website of Omega Delta Phi and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"partnership"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_omegadel_search.search",
  "inputs": {
    "search": "partnership",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.omegadeltaphi.com.

## Not used

- `/pages`: failed live test: HTTP 403

