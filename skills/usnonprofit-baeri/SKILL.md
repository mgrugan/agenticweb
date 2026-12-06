# Bay Area Environmental Research Institute

The official website of Bay Area Environmental Research Institute: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://baeri.org
- **API:** https://baeri.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Bay Area Environmental Research Institute

`social.usnonprofit_baeri_news.search` · `GET /posts` · passed 3/3 live tests, ~1265 ms

Latest news, announcements and notices published on the official website of Bay Area Environmental Research Institute, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_baeri_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Bay Area Environmental Research Institute

`social.usnonprofit_baeri_pages.search` · `GET /pages` · passed 3/3 live tests, ~866 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Bay Area Environmental Research Institute.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_baeri_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Bay Area Environmental Research …

`social.usnonprofit_baeri_search.search` · `GET /search` · passed 3/3 live tests, ~1054 ms

Search all news and pages on the official website of Bay Area Environmental Research Institute and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"characterizing"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_baeri_search.search",
  "inputs": {
    "search": "characterizing",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://baeri.org.

