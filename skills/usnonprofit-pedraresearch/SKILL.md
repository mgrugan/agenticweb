# Pediatric Dermatology Research Alliance

The official website of Pediatric Dermatology Research Alliance: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://pedraresearch.org
- **API:** https://pedraresearch.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Pediatric Dermatology Research Alliance

`social.usnonprofit_pedrares_news.search` · `GET /posts` · passed 3/3 live tests, ~1114 ms

Latest news, announcements and notices published on the official website of Pediatric Dermatology Research Alliance, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_pedrares_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Pediatric Dermatology Research Alliance

`social.usnonprofit_pedrares_pages.search` · `GET /pages` · passed 3/3 live tests, ~1995 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Pediatric Dermatology Research Alliance.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_pedrares_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Pediatric Dermatology Research A…

`social.usnonprofit_pedrares_search.search` · `GET /search` · passed 3/3 live tests, ~2100 ms

Search all news and pages on the official website of Pediatric Dermatology Research Alliance and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"composition"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_pedrares_search.search",
  "inputs": {
    "search": "composition",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://pedraresearch.org.
Publishes llms.txt.

