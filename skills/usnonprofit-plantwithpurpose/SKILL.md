# Plant with Purpose

The official website of Plant with Purpose: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.plantwithpurpose.org
- **API:** https://www.plantwithpurpose.org/wp-json/wp/v2
- **robots.txt:** 10 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Plant with Purpose

`social.usnonprofit_plantwit_news.search` · `GET /posts` · passed 3/3 live tests, ~748 ms

Latest news, announcements and notices published on the official website of Plant with Purpose, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_plantwit_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Plant with Purpose

`social.usnonprofit_plantwit_pages.search` · `GET /pages` · passed 3/3 live tests, ~1236 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Plant with Purpose.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_plantwit_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Plant with Purpose

`social.usnonprofit_plantwit_search.search` · `GET /search` · passed 3/3 live tests, ~1070 ms

Search all news and pages on the official website of Plant with Purpose and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"together"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_plantwit_search.search",
  "inputs": {
    "search": "together",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.plantwithpurpose.org.
Publishes llms.txt.

