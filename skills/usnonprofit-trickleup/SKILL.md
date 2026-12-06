# Trickle Up

The official website of Trickle Up: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://trickleup.org
- **API:** https://trickleup.org/wp-json/wp/v2
- **robots.txt:** 5 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Trickle Up

`social.usnonprofit_trickleu_news.search` · `GET /posts` · passed 3/3 live tests, ~721 ms

Latest news, announcements and notices published on the official website of Trickle Up, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_trickleu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Trickle Up

`social.usnonprofit_trickleu_pages.search` · `GET /pages` · passed 3/3 live tests, ~1635 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Trickle Up.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_trickleu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Trickle Up

`social.usnonprofit_trickleu_search.search` · `GET /search` · passed 3/3 live tests, ~2272 ms

Search all news and pages on the official website of Trickle Up and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"entrepreneur"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_trickleu_search.search",
  "inputs": {
    "search": "entrepreneur",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://trickleup.org.

