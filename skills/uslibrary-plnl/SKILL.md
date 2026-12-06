# Public Library of New London

The official website of Public Library of New London: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://plnl.org
- **API:** https://plnl.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Public Library of New London

`education.uslibrary_plnl_news.search` · `GET /posts` · passed 3/3 live tests, ~552 ms

Latest news, announcements and notices published on the official website of Public Library of New London, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_plnl_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Public Library of New London

`education.uslibrary_plnl_pages.search` · `GET /pages` · passed 3/3 live tests, ~1437 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Public Library of New London.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_plnl_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Public Library of New London

`education.uslibrary_plnl_search.search` · `GET /search` · passed 3/3 live tests, ~181 ms

Search all news and pages on the official website of Public Library of New London and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"adopt"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.uslibrary_plnl_search.search",
  "inputs": {
    "search": "adopt",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://plnl.org.

