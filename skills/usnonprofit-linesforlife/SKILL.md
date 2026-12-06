# Lines for Life

The official website of Lines for Life: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.linesforlife.org
- **API:** https://www.linesforlife.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Lines for Life

`social.usnonprofit_linesfor_news.search` · `GET /posts` · passed 3/3 live tests, ~1600 ms

Latest news, announcements and notices published on the official website of Lines for Life, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_linesfor_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Lines for Life

`social.usnonprofit_linesfor_pages.search` · `GET /pages` · passed 3/3 live tests, ~2329 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Lines for Life.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_linesfor_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Lines for Life

`social.usnonprofit_linesfor_search.search` · `GET /search` · passed 3/3 live tests, ~2735 ms

Search all news and pages on the official website of Lines for Life and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"youthline"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_linesfor_search.search",
  "inputs": {
    "search": "youthline",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.linesforlife.org.

