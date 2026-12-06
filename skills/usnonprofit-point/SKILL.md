# Point University

The official website of Point University: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://point.edu
- **API:** https://point.edu/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Point University

`social.usnonprofit_point_news.search` · `GET /posts` · passed 3/3 live tests, ~2043 ms

Latest news, announcements and notices published on the official website of Point University, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_point_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Point University

`social.usnonprofit_point_pages.search` · `GET /pages` · passed 3/3 live tests, ~926 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Point University.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_point_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Point University

`social.usnonprofit_point_search.search` · `GET /search` · passed 3/3 live tests, ~1644 ms

Search all news and pages on the official website of Point University and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"university"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_point_search.search",
  "inputs": {
    "search": "university",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://point.edu.

