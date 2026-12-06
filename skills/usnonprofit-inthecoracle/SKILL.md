# Coracle

The official website of Coracle: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.inthecoracle.org
- **API:** https://www.inthecoracle.org/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 30s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Coracle

`social.usnonprofit_inthecor_news.search` · `GET /posts` · passed 3/3 live tests, ~2444 ms

Latest news, announcements and notices published on the official website of Coracle, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_inthecor_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Coracle

`social.usnonprofit_inthecor_pages.search` · `GET /pages` · passed 3/3 live tests, ~4001 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Coracle.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_inthecor_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Coracle

`social.usnonprofit_inthecor_search.search` · `GET /search` · passed 3/3 live tests, ~2795 ms

Search all news and pages on the official website of Coracle and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"encouraging"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_inthecor_search.search",
  "inputs": {
    "search": "encouraging",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.inthecoracle.org.

