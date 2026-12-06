# Figure Skating in Harlem

The official website of Figure Skating in Harlem: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.figureskatinginharlem.org
- **API:** https://www.figureskatinginharlem.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Figure Skating in Harlem

`social.usnonprofit_figuresk_news.search` · `GET /posts` · passed 3/3 live tests, ~825 ms

Latest news, announcements and notices published on the official website of Figure Skating in Harlem, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_figuresk_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Figure Skating in Harlem

`social.usnonprofit_figuresk_pages.search` · `GET /pages` · passed 3/3 live tests, ~1006 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Figure Skating in Harlem.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_figuresk_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Figure Skating in Harlem

`social.usnonprofit_figuresk_search.search` · `GET /search` · passed 3/3 live tests, ~674 ms

Search all news and pages on the official website of Figure Skating in Harlem and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"students"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_figuresk_search.search",
  "inputs": {
    "search": "students",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.figureskatinginharlem.org.

