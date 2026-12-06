# White Earth Tribal and Community College

The official website of White Earth Tribal and Community College: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.wetcc.edu
- **API:** https://www.wetcc.edu/wp-json/wp/v2
- **robots.txt:** 5 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from White Earth Tribal and Community College

`social.usnonprofit_wetcc_news.search` · `GET /posts` · passed 3/3 live tests, ~1243 ms

Latest news, announcements and notices published on the official website of White Earth Tribal and Community College, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_wetcc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of White Earth Tribal and Community College

`social.usnonprofit_wetcc_pages.search` · `GET /pages` · passed 3/3 live tests, ~1105 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of White Earth Tribal and Community College.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_wetcc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of White Earth Tribal and Community…

`social.usnonprofit_wetcc_search.search` · `GET /search` · passed 3/3 live tests, ~1429 ms

Search all news and pages on the official website of White Earth Tribal and Community College and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"newsletter"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_wetcc_search.search",
  "inputs": {
    "search": "newsletter",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.wetcc.edu.

