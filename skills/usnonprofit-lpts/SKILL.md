# Louisville Presbyterian Theological Seminary

The official website of Louisville Presbyterian Theological Seminary: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.lpts.edu
- **API:** https://www.lpts.edu/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Louisville Presbyterian Theological Seminary

`social.usnonprofit_lpts_news.search` · `GET /posts` · passed 3/3 live tests, ~833 ms

Latest news, announcements and notices published on the official website of Louisville Presbyterian Theological Seminary, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_lpts_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Louisville Presbyterian Theological Sem…

`social.usnonprofit_lpts_pages.search` · `GET /pages` · passed 3/3 live tests, ~608 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Louisville Presbyterian Theological Seminary.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_lpts_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Louisville Presbyterian Theologi…

`social.usnonprofit_lpts_search.search` · `GET /search` · passed 3/3 live tests, ~1229 ms

Search all news and pages on the official website of Louisville Presbyterian Theological Seminary and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"louisville"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_lpts_search.search",
  "inputs": {
    "search": "louisville",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.lpts.edu.

