# Old Newsboys' Goodfellow Fund of Detroit

The official website of Old Newsboys' Goodfellow Fund of Detroit: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.detroitgoodfellows.org
- **API:** https://www.detroitgoodfellows.org/wp-json/wp/v2
- **robots.txt:** 7 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Old Newsboys' Goodfellow Fund of Detroit

`social.usnonprofit_detroitg_news.search` · `GET /posts` · passed 3/3 live tests, ~1185 ms

Latest news, announcements and notices published on the official website of Old Newsboys' Goodfellow Fund of Detroit, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_detroitg_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Old Newsboys' Goodfellow Fund of Detroit

`social.usnonprofit_detroitg_pages.search` · `GET /pages` · passed 3/3 live tests, ~2882 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Old Newsboys' Goodfellow Fund of Detroit.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_detroitg_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Old Newsboys' Goodfellow Fund of…

`social.usnonprofit_detroitg_search.search` · `GET /search` · passed 3/3 live tests, ~1712 ms

Search all news and pages on the official website of Old Newsboys' Goodfellow Fund of Detroit and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"goodfellows"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_detroitg_search.search",
  "inputs": {
    "search": "goodfellows",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.detroitgoodfellows.org.

