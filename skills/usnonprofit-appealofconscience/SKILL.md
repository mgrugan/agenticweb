# The Appeal of Conscience Foundation

The official website of The Appeal of Conscience Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://appealofconscience.org
- **API:** https://appealofconscience.org/wp-json/wp/v2
- **robots.txt:** 25 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Appeal of Conscience Foundation

`social.usnonprofit_appealof_news.search` · `GET /posts` · passed 3/3 live tests, ~1062 ms

Latest news, announcements and notices published on the official website of The Appeal of Conscience Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_appealof_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Appeal of Conscience Foundation

`social.usnonprofit_appealof_pages.search` · `GET /pages` · passed 3/3 live tests, ~1459 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Appeal of Conscience Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_appealof_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Appeal of Conscience Foundation

`social.usnonprofit_appealof_search.search` · `GET /search` · passed 3/3 live tests, ~1518 ms

Search all news and pages on the official website of The Appeal of Conscience Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"conscience"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_appealof_search.search",
  "inputs": {
    "search": "conscience",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://appealofconscience.org.

