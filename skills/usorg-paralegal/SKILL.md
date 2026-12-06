# Center for Advanced Legal Studies

The official website of Center for Advanced Legal Studies: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://paralegal.edu
- **API:** https://paralegal.edu/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Center for Advanced Legal Studies

`business.usorg_paralegal_news.search` · `GET /posts` · passed 3/3 live tests, ~344 ms

Latest news, announcements and notices published on the official website of Center for Advanced Legal Studies, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_paralegal_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Center for Advanced Legal Studies

`business.usorg_paralegal_pages.search` · `GET /pages` · passed 3/3 live tests, ~638 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Center for Advanced Legal Studies.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_paralegal_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Center for Advanced Legal Studies

`business.usorg_paralegal_search.search` · `GET /search` · passed 3/3 live tests, ~2811 ms

Search all news and pages on the official website of Center for Advanced Legal Studies and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"inconsistencies"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_paralegal_search.search",
  "inputs": {
    "search": "inconsistencies",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://paralegal.edu.

