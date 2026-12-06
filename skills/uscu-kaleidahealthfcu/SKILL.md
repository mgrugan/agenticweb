# Kaleida Health Credit Union

The official website of Kaleida Health Credit Union (Buffalo, NY): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.kaleidahealthfcu.org
- **API:** https://www.kaleidahealthfcu.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Kaleida Health Credit Union

`finance.uscu_kaleidahealthfc_news.search` · `GET /posts` · passed 3/3 live tests, ~1325 ms

Latest news, announcements and notices published on the official website of Kaleida Health Credit Union (Buffalo, NY), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_kaleidahealthfc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Kaleida Health Credit Union

`finance.uscu_kaleidahealthfc_pages.search` · `GET /pages` · passed 3/3 live tests, ~2169 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Kaleida Health Credit Union (Buffalo, NY).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_kaleidahealthfc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Kaleida Health Credit Union

`finance.uscu_kaleidahealthfc_search.search` · `GET /search` · passed 3/3 live tests, ~1688 ms

Search all news and pages on the official website of Kaleida Health Credit Union (Buffalo, NY) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"footer"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.uscu_kaleidahealthfc_search.search",
  "inputs": {
    "search": "footer",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.kaleidahealthfcu.org.

