# Old Bergen Church congregation

The official website of Old Bergen Church congregation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://oldbergenchurch.com
- **API:** https://oldbergenchurch.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Old Bergen Church congregation

`social.usnonprofit_oldberge_news.search` · `GET /posts` · passed 3/3 live tests, ~499 ms

Latest news, announcements and notices published on the official website of Old Bergen Church congregation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_oldberge_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Old Bergen Church congregation

`social.usnonprofit_oldberge_pages.search` · `GET /pages` · passed 3/3 live tests, ~533 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Old Bergen Church congregation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_oldberge_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Old Bergen Church congregation

`social.usnonprofit_oldberge_search.search` · `GET /search` · passed 3/3 live tests, ~522 ms

Search all news and pages on the official website of Old Bergen Church congregation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"church"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_oldberge_search.search",
  "inputs": {
    "search": "church",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://oldbergenchurch.com.

