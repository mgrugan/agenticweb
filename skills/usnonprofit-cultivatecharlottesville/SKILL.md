# Cultivate Charlottesville

The official website of Cultivate Charlottesville: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://cultivatecharlottesville.org
- **API:** https://cultivatecharlottesville.org/wp-json/wp/v2
- **robots.txt:** 4 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Cultivate Charlottesville

`social.usnonprofit_cultivat_news.search` · `GET /posts` · passed 3/3 live tests, ~1696 ms

Latest news, announcements and notices published on the official website of Cultivate Charlottesville, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cultivat_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Cultivate Charlottesville

`social.usnonprofit_cultivat_pages.search` · `GET /pages` · passed 3/3 live tests, ~749 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Cultivate Charlottesville.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cultivat_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Cultivate Charlottesville

`social.usnonprofit_cultivat_search.search` · `GET /search` · passed 3/3 live tests, ~668 ms

Search all news and pages on the official website of Cultivate Charlottesville and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"update"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_cultivat_search.search",
  "inputs": {
    "search": "update",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://cultivatecharlottesville.org.

