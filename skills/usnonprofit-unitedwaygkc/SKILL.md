# United Way of Greater Kansas City

The official website of United Way of Greater Kansas City: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://unitedwaygkc.org
- **API:** https://unitedwaygkc.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from United Way of Greater Kansas City

`social.usnonprofit_unitedwa_news.search` · `GET /posts` · passed 3/3 live tests, ~6463 ms

Latest news, announcements and notices published on the official website of United Way of Greater Kansas City, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_unitedwa_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of United Way of Greater Kansas City

`social.usnonprofit_unitedwa_pages.search` · `GET /pages` · passed 3/3 live tests, ~5276 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of United Way of Greater Kansas City.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_unitedwa_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of United Way of Greater Kansas City

`social.usnonprofit_unitedwa_search.search` · `GET /search` · passed 3/3 live tests, ~4857 ms

Search all news and pages on the official website of United Way of Greater Kansas City and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"announces"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_unitedwa_search.search",
  "inputs": {
    "search": "announces",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://unitedwaygkc.org.

