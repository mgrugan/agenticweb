# Financial Transparency Coalition

The official website of Financial Transparency Coalition: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://financialtransparency.org
- **API:** https://financialtransparency.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Financial Transparency Coalition

`social.usnonprofit_financia_news.search` · `GET /posts` · passed 3/3 live tests, ~1352 ms

Latest news, announcements and notices published on the official website of Financial Transparency Coalition, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_financia_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Financial Transparency Coalition

`social.usnonprofit_financia_pages.search` · `GET /pages` · passed 3/3 live tests, ~622 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Financial Transparency Coalition.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_financia_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Financial Transparency Coalition

`social.usnonprofit_financia_search.search` · `GET /search` · passed 3/3 live tests, ~1052 ms

Search all news and pages on the official website of Financial Transparency Coalition and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"financial"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_financia_search.search",
  "inputs": {
    "search": "financial",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://financialtransparency.org.

