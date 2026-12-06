# Community Foundation of Grant County Indiana

The official website of Community Foundation of Grant County Indiana: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://givetogrant.org
- **API:** https://givetogrant.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Community Foundation of Grant County Indiana

`social.usnonprofit_givetogr_news.search` · `GET /posts` · passed 3/3 live tests, ~1391 ms

Latest news, announcements and notices published on the official website of Community Foundation of Grant County Indiana, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_givetogr_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Community Foundation of Grant County In…

`social.usnonprofit_givetogr_pages.search` · `GET /pages` · passed 3/3 live tests, ~1108 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Community Foundation of Grant County Indiana.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_givetogr_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Community Foundation of Grant Co…

`social.usnonprofit_givetogr_search.search` · `GET /search` · passed 3/3 live tests, ~858 ms

Search all news and pages on the official website of Community Foundation of Grant County Indiana and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"generations"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_givetogr_search.search",
  "inputs": {
    "search": "generations",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://givetogrant.org.

