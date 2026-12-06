# Horizon Credit Union

The official website of Horizon Credit Union (Williamsport, PA): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://horizonfcu.org
- **API:** https://horizonfcu.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Horizon Credit Union

`finance.uscu_horizonfcu_news.search` · `GET /posts` · passed 3/3 live tests, ~337 ms

Latest news, announcements and notices published on the official website of Horizon Credit Union (Williamsport, PA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_horizonfcu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Horizon Credit Union

`finance.uscu_horizonfcu_pages.search` · `GET /pages` · passed 3/3 live tests, ~724 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Horizon Credit Union (Williamsport, PA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_horizonfcu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Horizon Credit Union

`finance.uscu_horizonfcu_search.search` · `GET /search` · passed 3/3 live tests, ~670 ms

Search all news and pages on the official website of Horizon Credit Union (Williamsport, PA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"santa"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.uscu_horizonfcu_search.search",
  "inputs": {
    "search": "santa",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://horizonfcu.org.

