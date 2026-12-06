# The Women's Fund Miami-Dade

The official website of The Women's Fund Miami-Dade: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://womensfundmiami.org
- **API:** https://womensfundmiami.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Women's Fund Miami-Dade

`social.usnonprofit_womensfu_news.search` · `GET /posts` · passed 3/3 live tests, ~1173 ms

Latest news, announcements and notices published on the official website of The Women's Fund Miami-Dade, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_womensfu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Women's Fund Miami-Dade

`social.usnonprofit_womensfu_pages.search` · `GET /pages` · passed 3/3 live tests, ~1998 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Women's Fund Miami-Dade.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_womensfu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Women's Fund Miami-Dade

`social.usnonprofit_womensfu_search.search` · `GET /search` · passed 3/3 live tests, ~1237 ms

Search all news and pages on the official website of The Women's Fund Miami-Dade and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"collaborative"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_womensfu_search.search",
  "inputs": {
    "search": "collaborative",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://womensfundmiami.org.

