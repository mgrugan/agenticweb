# Millennia Atlantic University

The official website of Millennia Atlantic University: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://maufl.edu
- **API:** https://maufl.edu/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Millennia Atlantic University

`business.usorg_maufl_news.search` · `GET /posts` · passed 3/3 live tests, ~286 ms

Latest news, announcements and notices published on the official website of Millennia Atlantic University, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_maufl_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Millennia Atlantic University

`business.usorg_maufl_pages.search` · `GET /pages` · passed 3/3 live tests, ~1382 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Millennia Atlantic University.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_maufl_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Millennia Atlantic University

`business.usorg_maufl_search.search` · `GET /search` · passed 3/3 live tests, ~1118 ms

Search all news and pages on the official website of Millennia Atlantic University and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"management"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_maufl_search.search",
  "inputs": {
    "search": "management",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://maufl.edu.

