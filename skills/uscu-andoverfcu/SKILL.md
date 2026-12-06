# The Andovers Credit Union

The official website of The Andovers Credit Union (Andover, MA): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://andoverfcu.com
- **API:** https://andoverfcu.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Andovers Credit Union

`finance.uscu_andoverfcu_news.search` · `GET /posts` · passed 3/3 live tests, ~1295 ms

Latest news, announcements and notices published on the official website of The Andovers Credit Union (Andover, MA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_andoverfcu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Andovers Credit Union

`finance.uscu_andoverfcu_pages.search` · `GET /pages` · passed 3/3 live tests, ~1060 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Andovers Credit Union (Andover, MA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_andoverfcu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://andoverfcu.com.

## Not used

- `/search`: failed live test: HTTP 404

