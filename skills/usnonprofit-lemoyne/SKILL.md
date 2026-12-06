# Le Moyne College

The official website of Le Moyne College: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.lemoyne.edu
- **API:** https://www.lemoyne.edu/wp-json/wp/v2
- **robots.txt:** 1 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Le Moyne College

`social.usnonprofit_lemoyne_news.search` · `GET /posts` · passed 3/3 live tests, ~1983 ms

Latest news, announcements and notices published on the official website of Le Moyne College, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_lemoyne_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Le Moyne College

`social.usnonprofit_lemoyne_pages.search` · `GET /pages` · passed 3/3 live tests, ~1260 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Le Moyne College.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_lemoyne_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Le Moyne College

`social.usnonprofit_lemoyne_search.search` · `GET /search` · passed 3/3 live tests, ~1247 ms

Search all news and pages on the official website of Le Moyne College and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_lemoyne_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.lemoyne.edu.

