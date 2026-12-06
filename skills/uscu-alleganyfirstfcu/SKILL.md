# Allegany First Credit Union

The official website of Allegany First Credit Union (Fillmore, NY): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.alleganyfirstfcu.com
- **API:** https://www.alleganyfirstfcu.com/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Allegany First Credit Union

`finance.uscu_alleganyfirstfc_news.search` · `GET /posts` · passed 3/3 live tests, ~1028 ms

Latest news, announcements and notices published on the official website of Allegany First Credit Union (Fillmore, NY), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_alleganyfirstfc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Allegany First Credit Union

`finance.uscu_alleganyfirstfc_pages.search` · `GET /pages` · passed 3/3 live tests, ~1229 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Allegany First Credit Union (Fillmore, NY).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_alleganyfirstfc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Allegany First Credit Union

`finance.uscu_alleganyfirstfc_search.search` · `GET /search` · passed 3/3 live tests, ~1467 ms

Search all news and pages on the official website of Allegany First Credit Union (Fillmore, NY) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"change"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.uscu_alleganyfirstfc_search.search",
  "inputs": {
    "search": "change",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.alleganyfirstfcu.com.

