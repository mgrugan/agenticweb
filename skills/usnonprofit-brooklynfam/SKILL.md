# Bklyn FAM

The official website of Bklyn FAM: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://brooklynfam.org
- **API:** https://brooklynfam.org/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Bklyn FAM

`social.usnonprofit_brooklyn_news.search` · `GET /posts` · passed 3/3 live tests, ~1173 ms

Latest news, announcements and notices published on the official website of Bklyn FAM, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_brooklyn_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Bklyn FAM

`social.usnonprofit_brooklyn_pages.search` · `GET /pages` · passed 3/3 live tests, ~472 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Bklyn FAM.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_brooklyn_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Bklyn FAM

`social.usnonprofit_brooklyn_search.search` · `GET /search` · passed 3/3 live tests, ~462 ms

Search all news and pages on the official website of Bklyn FAM and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"brooklyn"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_brooklyn_search.search",
  "inputs": {
    "search": "brooklyn",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://brooklynfam.org.

