# Actors Playhouse

The official website of Actors Playhouse: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.actorsplayhouse.org
- **API:** https://www.actorsplayhouse.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Actors Playhouse

`social.usnonprofit_actorspl_news.search` · `GET /posts` · passed 3/3 live tests, ~2642 ms

Latest news, announcements and notices published on the official website of Actors Playhouse, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_actorspl_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Actors Playhouse

`social.usnonprofit_actorspl_pages.search` · `GET /pages` · passed 3/3 live tests, ~3015 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Actors Playhouse.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_actorspl_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Actors Playhouse

`social.usnonprofit_actorspl_search.search` · `GET /search` · passed 3/3 live tests, ~3007 ms

Search all news and pages on the official website of Actors Playhouse and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"playhouse"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_actorspl_search.search",
  "inputs": {
    "search": "playhouse",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.actorsplayhouse.org.

