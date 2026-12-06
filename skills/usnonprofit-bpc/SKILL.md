# Brewton–Parker Christian University

The official website of Brewton–Parker Christian University: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.bpc.edu
- **API:** https://www.bpc.edu/wp-json/wp/v2
- **robots.txt:** 5 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Brewton–Parker Christian University

`social.usnonprofit_bpc_news.search` · `GET /posts` · passed 3/3 live tests, ~665 ms

Latest news, announcements and notices published on the official website of Brewton–Parker Christian University, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_bpc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Brewton–Parker Christian University

`social.usnonprofit_bpc_pages.search` · `GET /pages` · passed 3/3 live tests, ~1399 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Brewton–Parker Christian University.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_bpc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Brewton–Parker Christian University

`social.usnonprofit_bpc_search.search` · `GET /search` · passed 3/3 live tests, ~410 ms

Search all news and pages on the official website of Brewton–Parker Christian University and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"crowned"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_bpc_search.search",
  "inputs": {
    "search": "crowned",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.bpc.edu.
Publishes llms.txt.

