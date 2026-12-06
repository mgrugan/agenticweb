# Northeastern University

The official website of Northeastern University: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.northeastern.edu
- **API:** https://www.northeastern.edu/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Northeastern University

`social.usnonprofit_northeas_news.search` · `GET /posts` · passed 3/3 live tests, ~1651 ms

Latest news, announcements and notices published on the official website of Northeastern University, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_northeas_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Northeastern University

`social.usnonprofit_northeas_pages.search` · `GET /pages` · passed 3/3 live tests, ~941 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Northeastern University.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_northeas_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Northeastern University

`social.usnonprofit_northeas_search.search` · `GET /search` · passed 3/3 live tests, ~1019 ms

Search all news and pages on the official website of Northeastern University and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"julietta"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_northeas_search.search",
  "inputs": {
    "search": "julietta",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.northeastern.edu.

