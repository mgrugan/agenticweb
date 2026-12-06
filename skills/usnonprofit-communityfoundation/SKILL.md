# Community Foundation of Western Massachusetts

The official website of Community Foundation of Western Massachusetts: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://communityfoundation.org
- **API:** https://communityfoundation.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Community Foundation of Western Massachusetts

`social.usnonprofit_communit_news.search` · `GET /posts` · passed 3/3 live tests, ~822 ms

Latest news, announcements and notices published on the official website of Community Foundation of Western Massachusetts, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_communit_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Community Foundation of Western Massach…

`social.usnonprofit_communit_pages.search` · `GET /pages` · passed 3/3 live tests, ~546 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Community Foundation of Western Massachusetts.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_communit_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Community Foundation of Western …

`social.usnonprofit_communit_search.search` · `GET /search` · passed 3/3 live tests, ~772 ms

Search all news and pages on the official website of Community Foundation of Western Massachusetts and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"available"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_communit_search.search",
  "inputs": {
    "search": "available",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://communityfoundation.org.

