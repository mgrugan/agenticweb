# Luther College

The official website of Luther College: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.luther.edu
- **API:** https://www.luther.edu/wp-json/wp/v2
- **robots.txt:** 15 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Luther College

`social.usnonprofit_luther_news.search` · `GET /posts` · passed 3/3 live tests, ~1556 ms

Latest news, announcements and notices published on the official website of Luther College, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_luther_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Luther College

`social.usnonprofit_luther_pages.search` · `GET /pages` · passed 3/3 live tests, ~1557 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Luther College.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_luther_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Luther College

`social.usnonprofit_luther_search.search` · `GET /search` · passed 3/3 live tests, ~1248 ms

Search all news and pages on the official website of Luther College and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"extraordinary"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_luther_search.search",
  "inputs": {
    "search": "extraordinary",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.luther.edu.
Publishes llms.txt.

