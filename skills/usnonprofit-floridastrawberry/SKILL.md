# Florida Strawberry Research and Education Foundation

The official website of Florida Strawberry Research and Education Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://floridastrawberry.org
- **API:** https://floridastrawberry.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Florida Strawberry Research and Education …

`social.usnonprofit_floridas_news.search` · `GET /posts` · passed 3/3 live tests, ~746 ms

Latest news, announcements and notices published on the official website of Florida Strawberry Research and Education Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_floridas_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Florida Strawberry Research and Educati…

`social.usnonprofit_floridas_pages.search` · `GET /pages` · passed 3/3 live tests, ~1114 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Florida Strawberry Research and Education Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_floridas_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Florida Strawberry Research and …

`social.usnonprofit_floridas_search.search` · `GET /search` · passed 3/3 live tests, ~525 ms

Search all news and pages on the official website of Florida Strawberry Research and Education Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"banquet"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_floridas_search.search",
  "inputs": {
    "search": "banquet",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://floridastrawberry.org.

