# Beacon Credit Union, Incorporated Credit Union

The official website of Beacon Credit Union, Incorporated Credit Union (Lynchburg, VA): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.mybcu.org
- **API:** https://www.mybcu.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Beacon Credit Union, Incorporated Credit U…

`finance.uscu_mybcu_news.search` · `GET /posts` · passed 3/3 live tests, ~602 ms

Latest news, announcements and notices published on the official website of Beacon Credit Union, Incorporated Credit Union (Lynchburg, VA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_mybcu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Beacon Credit Union, Incorporated Credi…

`finance.uscu_mybcu_pages.search` · `GET /pages` · passed 3/3 live tests, ~1242 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Beacon Credit Union, Incorporated Credit Union (Lynchburg, VA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_mybcu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Beacon Credit Union, Incorporate…

`finance.uscu_mybcu_search.search` · `GET /search` · passed 3/3 live tests, ~770 ms

Search all news and pages on the official website of Beacon Credit Union, Incorporated Credit Union (Lynchburg, VA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"cardholders"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.uscu_mybcu_search.search",
  "inputs": {
    "search": "cardholders",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.mybcu.org.
Publishes llms.txt.

