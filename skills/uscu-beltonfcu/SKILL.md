# Belton Credit Union

The official website of Belton Credit Union (Belton, TX): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://beltonfcu.com
- **API:** https://beltonfcu.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Belton Credit Union

`finance.uscu_beltonfcu_news.search` · `GET /posts` · passed 3/3 live tests, ~2018 ms

Latest news, announcements and notices published on the official website of Belton Credit Union (Belton, TX), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_beltonfcu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Belton Credit Union

`finance.uscu_beltonfcu_pages.search` · `GET /pages` · passed 3/3 live tests, ~3319 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Belton Credit Union (Belton, TX).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_beltonfcu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Belton Credit Union

`finance.uscu_beltonfcu_search.search` · `GET /search` · passed 3/3 live tests, ~2232 ms

Search all news and pages on the official website of Belton Credit Union (Belton, TX) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"teachers"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.uscu_beltonfcu_search.search",
  "inputs": {
    "search": "teachers",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://beltonfcu.com.

