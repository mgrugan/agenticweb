# Catholic Worker Movement

The official website of Catholic Worker Movement: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://catholicworker.org
- **API:** https://catholicworker.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Catholic Worker Movement

`social.usnonprofit_catholic_news.search` · `GET /posts` · passed 3/3 live tests, ~1369 ms

Latest news, announcements and notices published on the official website of Catholic Worker Movement, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_catholic_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Catholic Worker Movement

`social.usnonprofit_catholic_pages.search` · `GET /pages` · passed 3/3 live tests, ~1455 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Catholic Worker Movement.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_catholic_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Catholic Worker Movement

`social.usnonprofit_catholic_search.search` · `GET /search` · passed 3/3 live tests, ~1181 ms

Search all news and pages on the official website of Catholic Worker Movement and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"schoolhouse"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_catholic_search.search",
  "inputs": {
    "search": "schoolhouse",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://catholicworker.org.

