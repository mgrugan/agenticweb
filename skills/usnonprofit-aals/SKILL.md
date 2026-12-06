# Association of American Law Schools

The official website of Association of American Law Schools: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.aals.org
- **API:** https://www.aals.org/wp-json/wp/v2
- **robots.txt:** 4 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Association of American Law Schools

`social.usnonprofit_aals_news.search` · `GET /posts` · passed 3/3 live tests, ~1064 ms

Latest news, announcements and notices published on the official website of Association of American Law Schools, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aals_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Association of American Law Schools

`social.usnonprofit_aals_pages.search` · `GET /pages` · passed 3/3 live tests, ~1748 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Association of American Law Schools.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aals_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Association of American Law Schools

`social.usnonprofit_aals_search.search` · `GET /search` · passed 3/3 live tests, ~3083 ms

Search all news and pages on the official website of Association of American Law Schools and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"standardization"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_aals_search.search",
  "inputs": {
    "search": "standardization",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.aals.org.

