# Drury University

The official website of Drury University: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.drury.edu
- **API:** https://www.drury.edu/wp-json/wp/v2
- **robots.txt:** 8 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Drury University

`social.usnonprofit_drury_news.search` · `GET /posts` · passed 3/3 live tests, ~1202 ms

Latest news, announcements and notices published on the official website of Drury University, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_drury_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Drury University

`social.usnonprofit_drury_pages.search` · `GET /pages` · passed 3/3 live tests, ~1711 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Drury University.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_drury_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Drury University

`social.usnonprofit_drury_search.search` · `GET /search` · passed 3/3 live tests, ~1936 ms

Search all news and pages on the official website of Drury University and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"assistance"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_drury_search.search",
  "inputs": {
    "search": "assistance",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.drury.edu.
Publishes llms.txt.

