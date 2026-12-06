# The Village of New Holland

The official website of The Village of New Holland (New Holland, OH): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://villageofnewholland-oh.gov
- **API:** https://villageofnewholland-oh.gov/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Village of New Holland

`government.usgov_villageofnewho_news.search` · `GET /posts` · passed 3/3 live tests, ~1006 ms

Latest news, announcements and notices published on the official website of The Village of New Holland (New Holland, OH), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_villageofnewho_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Village of New Holland

`government.usgov_villageofnewho_pages.search` · `GET /pages` · passed 3/3 live tests, ~1474 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Village of New Holland (New Holland, OH).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_villageofnewho_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Village of New Holland

`government.usgov_villageofnewho_search.search` · `GET /search` · passed 3/3 live tests, ~1758 ms

Search all news and pages on the official website of The Village of New Holland (New Holland, OH) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"alert"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_villageofnewho_search.search",
  "inputs": {
    "search": "alert",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://villageofnewholland-oh.gov.

