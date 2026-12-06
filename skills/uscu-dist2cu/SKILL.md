# Highway District 2 Credit Union

The official website of Highway District 2 Credit Union (Fort Worth, TX): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://dist2cu.com
- **API:** https://dist2cu.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Highway District 2 Credit Union

`finance.uscu_dist2cu_news.search` · `GET /posts` · passed 3/3 live tests, ~971 ms

Latest news, announcements and notices published on the official website of Highway District 2 Credit Union (Fort Worth, TX), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_dist2cu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Highway District 2 Credit Union

`finance.uscu_dist2cu_pages.search` · `GET /pages` · passed 3/3 live tests, ~761 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Highway District 2 Credit Union (Fort Worth, TX).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_dist2cu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Highway District 2 Credit Union

`finance.uscu_dist2cu_search.search` · `GET /search` · passed 3/3 live tests, ~762 ms

Search all news and pages on the official website of Highway District 2 Credit Union (Fort Worth, TX) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.uscu_dist2cu_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://dist2cu.com.

