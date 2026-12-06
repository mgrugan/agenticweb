# New Orleans Police Department Emp. Credit Union

The official website of New Orleans Police Department Emp. Credit Union (New Orleans, LA): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://nopdecu.com
- **API:** https://nopdecu.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from New Orleans Police Department Emp. Credit …

`finance.uscu_nopdecu_news.search` · `GET /posts` · passed 3/3 live tests, ~639 ms

Latest news, announcements and notices published on the official website of New Orleans Police Department Emp. Credit Union (New Orleans, LA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_nopdecu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of New Orleans Police Department Emp. Cred…

`finance.uscu_nopdecu_pages.search` · `GET /pages` · passed 3/3 live tests, ~104 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of New Orleans Police Department Emp. Credit Union (New Orleans, LA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_nopdecu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of New Orleans Police Department Em…

`finance.uscu_nopdecu_search.search` · `GET /search` · passed 3/3 live tests, ~413 ms

Search all news and pages on the official website of New Orleans Police Department Emp. Credit Union (New Orleans, LA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.uscu_nopdecu_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://nopdecu.com.

