# Fuller Theological Seminary

The official website of Fuller Theological Seminary: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.fuller.edu
- **API:** https://www.fuller.edu/wp-json/wp/v2
- **robots.txt:** 0 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Fuller Theological Seminary

`social.usnonprofit_fuller_news.search` · `GET /posts` · passed 3/3 live tests, ~1316 ms

Latest news, announcements and notices published on the official website of Fuller Theological Seminary, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_fuller_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Fuller Theological Seminary

`social.usnonprofit_fuller_pages.search` · `GET /pages` · passed 3/3 live tests, ~1592 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Fuller Theological Seminary.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_fuller_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Fuller Theological Seminary

`social.usnonprofit_fuller_search.search` · `GET /search` · passed 3/3 live tests, ~1428 ms

Search all news and pages on the official website of Fuller Theological Seminary and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"theological"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_fuller_search.search",
  "inputs": {
    "search": "theological",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.fuller.edu.
Publishes llms.txt.

