# Immaculata University

The official website of Immaculata University: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.immaculata.edu
- **API:** https://www.immaculata.edu/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Immaculata University

`social.usnonprofit_immacula_news.search` · `GET /posts` · passed 3/3 live tests, ~2608 ms

Latest news, announcements and notices published on the official website of Immaculata University, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_immacula_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Immaculata University

`social.usnonprofit_immacula_pages.search` · `GET /pages` · passed 3/3 live tests, ~2431 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Immaculata University.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_immacula_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Immaculata University

`social.usnonprofit_immacula_search.search` · `GET /search` · passed 3/3 live tests, ~2593 ms

Search all news and pages on the official website of Immaculata University and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"immaculata"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_immacula_search.search",
  "inputs": {
    "search": "immaculata",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.immaculata.edu.
Publishes llms.txt.

