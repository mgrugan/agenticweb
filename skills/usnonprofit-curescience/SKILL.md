# CureScience

The official website of CureScience: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.curescience.org
- **API:** https://www.curescience.org/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from CureScience

`social.usnonprofit_curescie_news.search` · `GET /posts` · passed 3/3 live tests, ~1602 ms

Latest news, announcements and notices published on the official website of CureScience, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_curescie_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of CureScience

`social.usnonprofit_curescie_pages.search` · `GET /pages` · passed 3/3 live tests, ~1641 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of CureScience.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_curescie_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of CureScience

`social.usnonprofit_curescie_search.search` · `GET /search` · passed 3/3 live tests, ~1056 ms

Search all news and pages on the official website of CureScience and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"testing"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_curescie_search.search",
  "inputs": {
    "search": "testing",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.curescience.org.
Publishes llms.txt.

