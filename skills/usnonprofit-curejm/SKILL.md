# Cure JM Foundation

The official website of Cure JM Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.curejm.org
- **API:** https://www.curejm.org/wp-json/wp/v2
- **robots.txt:** 4 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Cure JM Foundation

`social.usnonprofit_curejm_news.search` · `GET /posts` · passed 3/3 live tests, ~456 ms

Latest news, announcements and notices published on the official website of Cure JM Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_curejm_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Cure JM Foundation

`social.usnonprofit_curejm_pages.search` · `GET /pages` · passed 3/3 live tests, ~609 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Cure JM Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_curejm_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Cure JM Foundation

`social.usnonprofit_curejm_search.search` · `GET /search` · passed 3/3 live tests, ~665 ms

Search all news and pages on the official website of Cure JM Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"depression"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_curejm_search.search",
  "inputs": {
    "search": "depression",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.curejm.org.

