# San Francisco Tenants Union

The official website of San Francisco Tenants Union: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://sftu.org
- **API:** https://sftu.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from San Francisco Tenants Union

`social.usnonprofit_sftu_news.search` · `GET /posts` · passed 3/3 live tests, ~685 ms

Latest news, announcements and notices published on the official website of San Francisco Tenants Union, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_sftu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of San Francisco Tenants Union

`social.usnonprofit_sftu_pages.search` · `GET /pages` · passed 3/3 live tests, ~1062 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of San Francisco Tenants Union.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_sftu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of San Francisco Tenants Union

`social.usnonprofit_sftu_search.search` · `GET /search` · passed 3/3 live tests, ~829 ms

Search all news and pages on the official website of San Francisco Tenants Union and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"effective"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_sftu_search.search",
  "inputs": {
    "search": "effective",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://sftu.org.

