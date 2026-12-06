# Children'S Museum Of St. Tammany

The official website of Children'S Museum Of St. Tammany: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://cmstkids.org
- **API:** https://cmstkids.org/wp-json/wp/v2
- **robots.txt:** 6 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Children'S Museum Of St. Tammany

`places.usmuseum_cmstkids_news.search` · `GET /posts` · passed 3/3 live tests, ~3184 ms

Latest news, announcements and notices published on the official website of Children'S Museum Of St. Tammany, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_cmstkids_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Children'S Museum Of St. Tammany

`places.usmuseum_cmstkids_pages.search` · `GET /pages` · passed 3/3 live tests, ~4030 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Children'S Museum Of St. Tammany.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_cmstkids_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Children'S Museum Of St. Tammany

`places.usmuseum_cmstkids_search.search` · `GET /search` · passed 3/3 live tests, ~3052 ms

Search all news and pages on the official website of Children'S Museum Of St. Tammany and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_cmstkids_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://cmstkids.org.

