# Project Self-Sufficiency of Loveland-Fort Collins

The official website of Project Self-Sufficiency of Loveland-Fort Collins: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.bringthepower.org
- **API:** https://www.bringthepower.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Project Self-Sufficiency of Loveland-Fort …

`social.usnonprofit_bringthe_news.search` · `GET /posts` · passed 3/3 live tests, ~1387 ms

Latest news, announcements and notices published on the official website of Project Self-Sufficiency of Loveland-Fort Collins, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_bringthe_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Project Self-Sufficiency of Loveland-Fo…

`social.usnonprofit_bringthe_pages.search` · `GET /pages` · passed 3/3 live tests, ~993 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Project Self-Sufficiency of Loveland-Fort Collins.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_bringthe_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Project Self-Sufficiency of Love…

`social.usnonprofit_bringthe_search.search` · `GET /search` · passed 3/3 live tests, ~1135 ms

Search all news and pages on the official website of Project Self-Sufficiency of Loveland-Fort Collins and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"november"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_bringthe_search.search",
  "inputs": {
    "search": "november",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.bringthepower.org.

