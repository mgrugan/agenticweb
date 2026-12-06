# 1st Street Credit Union

The official website of 1st Street Credit Union (Sarasota, FL): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://1streetcu.com
- **API:** https://1streetcu.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from 1st Street Credit Union

`finance.uscu_1streetcu_news.search` · `GET /posts` · passed 3/3 live tests, ~534 ms

Latest news, announcements and notices published on the official website of 1st Street Credit Union (Sarasota, FL), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_1streetcu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of 1st Street Credit Union

`finance.uscu_1streetcu_pages.search` · `GET /pages` · passed 3/3 live tests, ~479 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of 1st Street Credit Union (Sarasota, FL).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_1streetcu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of 1st Street Credit Union

`finance.uscu_1streetcu_search.search` · `GET /search` · passed 3/3 live tests, ~483 ms

Search all news and pages on the official website of 1st Street Credit Union (Sarasota, FL) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"congratulations"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.uscu_1streetcu_search.search",
  "inputs": {
    "search": "congratulations",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://1streetcu.com.

