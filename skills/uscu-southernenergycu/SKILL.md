# Southern Energy Credit Union

The official website of Southern Energy Credit Union (Birmingham, AL): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.southernenergycu.org
- **API:** https://www.southernenergycu.org/wp-json/wp/v2
- **robots.txt:** 9 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Southern Energy Credit Union

`finance.uscu_southernenergyc_news.search` · `GET /posts` · passed 3/3 live tests, ~806 ms

Latest news, announcements and notices published on the official website of Southern Energy Credit Union (Birmingham, AL), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_southernenergyc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Southern Energy Credit Union

`finance.uscu_southernenergyc_pages.search` · `GET /pages` · passed 3/3 live tests, ~1560 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Southern Energy Credit Union (Birmingham, AL).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_southernenergyc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Southern Energy Credit Union

`finance.uscu_southernenergyc_search.search` · `GET /search` · passed 3/3 live tests, ~405 ms

Search all news and pages on the official website of Southern Energy Credit Union (Birmingham, AL) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"spending"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.uscu_southernenergyc_search.search",
  "inputs": {
    "search": "spending",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.southernenergycu.org.

