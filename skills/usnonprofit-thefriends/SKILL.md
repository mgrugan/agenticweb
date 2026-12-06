# The Friends of the Saint Paul Public Library

The official website of The Friends of the Saint Paul Public Library: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://thefriends.org
- **API:** https://thefriends.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Friends of the Saint Paul Public Library

`social.usnonprofit_thefrien_news.search` · `GET /posts` · passed 3/3 live tests, ~3075 ms

Latest news, announcements and notices published on the official website of The Friends of the Saint Paul Public Library, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_thefrien_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Friends of the Saint Paul Public Li…

`social.usnonprofit_thefrien_pages.search` · `GET /pages` · passed 3/3 live tests, ~804 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Friends of the Saint Paul Public Library.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_thefrien_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Friends of the Saint Paul Pu…

`social.usnonprofit_thefrien_search.search` · `GET /search` · passed 3/3 live tests, ~1284 ms

Search all news and pages on the official website of The Friends of the Saint Paul Public Library and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hiring"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_thefrien_search.search",
  "inputs": {
    "search": "hiring",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://thefriends.org.

