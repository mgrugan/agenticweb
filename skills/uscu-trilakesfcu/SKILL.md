# Tri-Lakes Credit Union

The official website of Tri-Lakes Credit Union (Saranac Lake, NY): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://trilakesfcu.com
- **API:** https://trilakesfcu.com/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 30s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Tri-Lakes Credit Union

`finance.uscu_trilakesfcu_news.search` · `GET /posts` · passed 3/3 live tests, ~960 ms

Latest news, announcements and notices published on the official website of Tri-Lakes Credit Union (Saranac Lake, NY), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_trilakesfcu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Tri-Lakes Credit Union

`finance.uscu_trilakesfcu_pages.search` · `GET /pages` · passed 3/3 live tests, ~705 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Tri-Lakes Credit Union (Saranac Lake, NY).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_trilakesfcu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Tri-Lakes Credit Union

`finance.uscu_trilakesfcu_search.search` · `GET /search` · passed 3/3 live tests, ~1090 ms

Search all news and pages on the official website of Tri-Lakes Credit Union (Saranac Lake, NY) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"offers"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.uscu_trilakesfcu_search.search",
  "inputs": {
    "search": "offers",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://trilakesfcu.com.

