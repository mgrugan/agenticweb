# Meadville Lombard Theological School

The official website of Meadville Lombard Theological School: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://meadville.edu
- **API:** https://meadville.edu/wp-json/wp/v2
- **robots.txt:** 7 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Meadville Lombard Theological School

`social.usnonprofit_meadvill_news.search` · `GET /posts` · passed 3/3 live tests, ~1924 ms

Latest news, announcements and notices published on the official website of Meadville Lombard Theological School, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_meadvill_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Meadville Lombard Theological School

`social.usnonprofit_meadvill_pages.search` · `GET /pages` · passed 3/3 live tests, ~2179 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Meadville Lombard Theological School.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_meadvill_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Meadville Lombard Theological Sc…

`social.usnonprofit_meadvill_search.search` · `GET /search` · passed 3/3 live tests, ~1547 ms

Search all news and pages on the official website of Meadville Lombard Theological School and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"imperial"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_meadvill_search.search",
  "inputs": {
    "search": "imperial",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://meadville.edu.

