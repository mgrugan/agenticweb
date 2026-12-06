# Retro Report

The official website of Retro Report: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://retroreport.org
- **API:** https://retroreport.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Retro Report

`social.usnonprofit_retrorep_news.search` · `GET /posts` · passed 3/3 live tests, ~1391 ms

Latest news, announcements and notices published on the official website of Retro Report, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_retrorep_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Retro Report

`social.usnonprofit_retrorep_pages.search` · `GET /pages` · passed 3/3 live tests, ~1398 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Retro Report.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_retrorep_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Retro Report

`social.usnonprofit_retrorep_search.search` · `GET /search` · passed 3/3 live tests, ~1424 ms

Search all news and pages on the official website of Retro Report and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"literate"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_retrorep_search.search",
  "inputs": {
    "search": "literate",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://retroreport.org.

