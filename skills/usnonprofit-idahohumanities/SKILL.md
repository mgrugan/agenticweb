# Idaho Humanities Council

The official website of Idaho Humanities Council: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://idahohumanities.org
- **API:** https://idahohumanities.org/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Idaho Humanities Council

`social.usnonprofit_idahohum_news.search` · `GET /posts` · passed 3/3 live tests, ~1485 ms

Latest news, announcements and notices published on the official website of Idaho Humanities Council, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_idahohum_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Idaho Humanities Council

`social.usnonprofit_idahohum_pages.search` · `GET /pages` · passed 3/3 live tests, ~1405 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Idaho Humanities Council.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_idahohum_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Idaho Humanities Council

`social.usnonprofit_idahohum_search.search` · `GET /search` · passed 3/3 live tests, ~1484 ms

Search all news and pages on the official website of Idaho Humanities Council and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"bother"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_idahohum_search.search",
  "inputs": {
    "search": "bother",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://idahohumanities.org.

