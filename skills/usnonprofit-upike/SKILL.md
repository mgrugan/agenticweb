# University of Pikeville

The official website of University of Pikeville: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.upike.edu
- **API:** https://www.upike.edu/wp-json/wp/v2
- **robots.txt:** 3 rules apply, crawl delay 20s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from University of Pikeville

`social.usnonprofit_upike_news.search` · `GET /posts` · passed 3/3 live tests, ~3470 ms

Latest news, announcements and notices published on the official website of University of Pikeville, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_upike_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of University of Pikeville

`social.usnonprofit_upike_pages.search` · `GET /pages` · passed 3/3 live tests, ~3428 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of University of Pikeville.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_upike_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of University of Pikeville

`social.usnonprofit_upike_search.search` · `GET /search` · passed 3/3 live tests, ~1496 ms

Search all news and pages on the official website of University of Pikeville and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"technology"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_upike_search.search",
  "inputs": {
    "search": "technology",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.upike.edu.

