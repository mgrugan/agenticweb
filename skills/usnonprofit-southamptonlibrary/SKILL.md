# Edwards Public Library

The official website of Edwards Public Library: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.southamptonlibrary.org
- **API:** https://www.southamptonlibrary.org/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 30s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Edwards Public Library

`social.usnonprofit_southamp_news.search` · `GET /posts` · passed 3/3 live tests, ~2183 ms

Latest news, announcements and notices published on the official website of Edwards Public Library, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_southamp_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Edwards Public Library

`social.usnonprofit_southamp_pages.search` · `GET /pages` · passed 3/3 live tests, ~2887 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Edwards Public Library.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_southamp_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Edwards Public Library

`social.usnonprofit_southamp_search.search` · `GET /search` · passed 3/3 live tests, ~3153 ms

Search all news and pages on the official website of Edwards Public Library and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"department"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_southamp_search.search",
  "inputs": {
    "search": "department",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.southamptonlibrary.org.

