# First Presbyterian Church of Glen Ellyn

The official website of First Presbyterian Church of Glen Ellyn: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://firstpresge.org
- **API:** https://firstpresge.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from First Presbyterian Church of Glen Ellyn

`social.usnonprofit_firstpre_news.search` · `GET /posts` · passed 3/3 live tests, ~1000 ms

Latest news, announcements and notices published on the official website of First Presbyterian Church of Glen Ellyn, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_firstpre_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of First Presbyterian Church of Glen Ellyn

`social.usnonprofit_firstpre_pages.search` · `GET /pages` · passed 3/3 live tests, ~1193 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of First Presbyterian Church of Glen Ellyn.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_firstpre_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of First Presbyterian Church of Gle…

`social.usnonprofit_firstpre_search.search` · `GET /search` · passed 3/3 live tests, ~453 ms

Search all news and pages on the official website of First Presbyterian Church of Glen Ellyn and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"christmas"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_firstpre_search.search",
  "inputs": {
    "search": "christmas",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://firstpresge.org.

