# American Lyme Disease Foundation

The official website of American Lyme Disease Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://aldf.com
- **API:** https://aldf.com/wp-json/wp/v2
- **robots.txt:** 3 rules apply, crawl delay 5s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from American Lyme Disease Foundation

`social.usnonprofit_aldf_news.search` · `GET /posts` · passed 3/3 live tests, ~958 ms

Latest news, announcements and notices published on the official website of American Lyme Disease Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aldf_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of American Lyme Disease Foundation

`social.usnonprofit_aldf_pages.search` · `GET /pages` · passed 3/3 live tests, ~1033 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of American Lyme Disease Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aldf_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of American Lyme Disease Foundation

`social.usnonprofit_aldf_search.search` · `GET /search` · passed 3/3 live tests, ~1622 ms

Search all news and pages on the official website of American Lyme Disease Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"application"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_aldf_search.search",
  "inputs": {
    "search": "application",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://aldf.com.

