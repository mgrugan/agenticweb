# Bossier Credit Union

The official website of Bossier Credit Union (Bossier City, LA): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.bossierfcu.org
- **API:** https://www.bossierfcu.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Bossier Credit Union

`finance.uscu_bossierfcu_news.search` · `GET /posts` · passed 3/3 live tests, ~1519 ms

Latest news, announcements and notices published on the official website of Bossier Credit Union (Bossier City, LA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_bossierfcu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Bossier Credit Union

`finance.uscu_bossierfcu_pages.search` · `GET /pages` · passed 3/3 live tests, ~2570 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Bossier Credit Union (Bossier City, LA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_bossierfcu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Bossier Credit Union

`finance.uscu_bossierfcu_search.search` · `GET /search` · passed 3/3 live tests, ~2226 ms

Search all news and pages on the official website of Bossier Credit Union (Bossier City, LA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"closure"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.uscu_bossierfcu_search.search",
  "inputs": {
    "search": "closure",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.bossierfcu.org.

