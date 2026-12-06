# Food for the Poor

The official website of Food for the Poor: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.foodforthepoor.com
- **API:** https://www.foodforthepoor.com/wp-json/wp/v2
- **robots.txt:** 0 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Food for the Poor

`social.usnonprofit_foodfort_news.search` · `GET /posts` · passed 3/3 live tests, ~757 ms

Latest news, announcements and notices published on the official website of Food for the Poor, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_foodfort_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Food for the Poor

`social.usnonprofit_foodfort_pages.search` · `GET /pages` · passed 3/3 live tests, ~665 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Food for the Poor.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_foodfort_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Food for the Poor

`social.usnonprofit_foodfort_search.search` · `GET /search` · passed 3/3 live tests, ~420 ms

Search all news and pages on the official website of Food for the Poor and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"inevitable"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_foodfort_search.search",
  "inputs": {
    "search": "inevitable",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.foodforthepoor.com.

