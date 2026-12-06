# Goodwill Sacramento Valley & Northern Nevada

The official website of Goodwill Sacramento Valley & Northern Nevada: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.goodwillsacto.org
- **API:** https://www.goodwillsacto.org/wp-json/wp/v2
- **robots.txt:** 17 rules apply, crawl delay 0.05s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Goodwill Sacramento Valley & Northern Nevada

`social.usnonprofit_goodwill_news.search` · `GET /posts` · passed 3/3 live tests, ~2749 ms

Latest news, announcements and notices published on the official website of Goodwill Sacramento Valley & Northern Nevada, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_goodwill_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Goodwill Sacramento Valley & Northern N…

`social.usnonprofit_goodwill_pages.search` · `GET /pages` · passed 3/3 live tests, ~2311 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Goodwill Sacramento Valley & Northern Nevada.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_goodwill_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Goodwill Sacramento Valley & Nor…

`social.usnonprofit_goodwill_search.search` · `GET /search` · passed 3/3 live tests, ~1457 ms

Search all news and pages on the official website of Goodwill Sacramento Valley & Northern Nevada and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"opportunity"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_goodwill_search.search",
  "inputs": {
    "search": "opportunity",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.goodwillsacto.org.

