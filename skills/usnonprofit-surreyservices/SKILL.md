# Surrey Services for Seniors

The official website of Surrey Services for Seniors: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.surreyservices.org
- **API:** https://www.surreyservices.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Surrey Services for Seniors

`social.usnonprofit_surreyse_news.search` · `GET /posts` · passed 3/3 live tests, ~2892 ms

Latest news, announcements and notices published on the official website of Surrey Services for Seniors, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_surreyse_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Surrey Services for Seniors

`social.usnonprofit_surreyse_pages.search` · `GET /pages` · passed 3/3 live tests, ~2356 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Surrey Services for Seniors.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_surreyse_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Surrey Services for Seniors

`social.usnonprofit_surreyse_search.search` · `GET /search` · passed 3/3 live tests, ~2412 ms

Search all news and pages on the official website of Surrey Services for Seniors and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"worked"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_surreyse_search.search",
  "inputs": {
    "search": "worked",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.surreyservices.org.

