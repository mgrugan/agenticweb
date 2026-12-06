# Altra Credit Union

The official website of Altra Credit Union (Onalaska, WI): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.altra.org
- **API:** https://www.altra.org/wp-json/wp/v2
- **robots.txt:** 25 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Altra Credit Union

`finance.uscu_altra_news.search` · `GET /posts` · passed 3/3 live tests, ~1054 ms

Latest news, announcements and notices published on the official website of Altra Credit Union (Onalaska, WI), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_altra_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Altra Credit Union

`finance.uscu_altra_pages.search` · `GET /pages` · passed 3/3 live tests, ~1074 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Altra Credit Union (Onalaska, WI).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_altra_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Altra Credit Union

`finance.uscu_altra_search.search` · `GET /search` · passed 3/3 live tests, ~767 ms

Search all news and pages on the official website of Altra Credit Union (Onalaska, WI) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"ceremony"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.uscu_altra_search.search",
  "inputs": {
    "search": "ceremony",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.altra.org.

