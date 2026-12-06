# California Institute of Advanced Management

The official website of California Institute of Advanced Management: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://www.ciam.edu
- **API:** https://www.ciam.edu/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from California Institute of Advanced Management

`business.usorg_ciam_news.search` · `GET /posts` · passed 3/3 live tests, ~2017 ms

Latest news, announcements and notices published on the official website of California Institute of Advanced Management, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_ciam_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of California Institute of Advanced Manage…

`business.usorg_ciam_pages.search` · `GET /pages` · passed 3/3 live tests, ~1767 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of California Institute of Advanced Management.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_ciam_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of California Institute of Advanced…

`business.usorg_ciam_search.search` · `GET /search` · passed 3/3 live tests, ~1190 ms

Search all news and pages on the official website of California Institute of Advanced Management and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"demonstrates"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_ciam_search.search",
  "inputs": {
    "search": "demonstrates",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ciam.edu.

