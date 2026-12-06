# Undue Medical Debt

The official website of Undue Medical Debt: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://unduemedicaldebt.org
- **API:** https://unduemedicaldebt.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Undue Medical Debt

`social.usnonprofit_unduemed_news.search` · `GET /posts` · passed 3/3 live tests, ~1977 ms

Latest news, announcements and notices published on the official website of Undue Medical Debt, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_unduemed_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Undue Medical Debt

`social.usnonprofit_unduemed_pages.search` · `GET /pages` · passed 3/3 live tests, ~3275 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Undue Medical Debt.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_unduemed_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Undue Medical Debt

`social.usnonprofit_unduemed_search.search` · `GET /search` · passed 3/3 live tests, ~3596 ms

Search all news and pages on the official website of Undue Medical Debt and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"clinicians"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_unduemed_search.search",
  "inputs": {
    "search": "clinicians",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://unduemedicaldebt.org.

