# Rutgers Graduate School of Education

The official website of Rutgers Graduate School of Education: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://gse.rutgers.edu
- **API:** https://gse.rutgers.edu/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Rutgers Graduate School of Education

`business.usorg_gse_rutgers_news.search` · `GET /posts` · passed 3/3 live tests, ~1434 ms

Latest news, announcements and notices published on the official website of Rutgers Graduate School of Education, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_gse_rutgers_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Rutgers Graduate School of Education

`business.usorg_gse_rutgers_pages.search` · `GET /pages` · passed 3/3 live tests, ~1561 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Rutgers Graduate School of Education.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_gse_rutgers_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Rutgers Graduate School of Educa…

`business.usorg_gse_rutgers_search.search` · `GET /search` · passed 3/3 live tests, ~706 ms

Search all news and pages on the official website of Rutgers Graduate School of Education and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"education"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_gse_rutgers_search.search",
  "inputs": {
    "search": "education",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://gse.rutgers.edu.

