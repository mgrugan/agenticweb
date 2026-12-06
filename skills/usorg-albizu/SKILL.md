# Carlos Albizu University

The official website of Carlos Albizu University: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://www.albizu.edu
- **API:** https://www.albizu.edu/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Carlos Albizu University

`business.usorg_albizu_news.search` · `GET /posts` · passed 3/3 live tests, ~4913 ms

Latest news, announcements and notices published on the official website of Carlos Albizu University, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_albizu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Carlos Albizu University

`business.usorg_albizu_pages.search` · `GET /pages` · passed 3/3 live tests, ~2246 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Carlos Albizu University.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_albizu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Carlos Albizu University

`business.usorg_albizu_search.search` · `GET /search` · passed 3/3 live tests, ~2118 ms

Search all news and pages on the official website of Carlos Albizu University and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"especializado"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_albizu_search.search",
  "inputs": {
    "search": "especializado",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.albizu.edu.
Publishes llms.txt.

