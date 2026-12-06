# St. Olaf College

The official website of St. Olaf College: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://wp.stolaf.edu
- **API:** https://wp.stolaf.edu/wp-json/wp/v2
- **robots.txt:** 26 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from St. Olaf College

`social.usnonprofit_wp_stola_news.search` · `GET /posts` · passed 3/3 live tests, ~1134 ms

Latest news, announcements and notices published on the official website of St. Olaf College, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_wp_stola_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of St. Olaf College

`social.usnonprofit_wp_stola_pages.search` · `GET /pages` · passed 3/3 live tests, ~1074 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of St. Olaf College.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_wp_stola_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of St. Olaf College

`social.usnonprofit_wp_stola_search.search` · `GET /search` · passed 3/3 live tests, ~3456 ms

Search all news and pages on the official website of St. Olaf College and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"exploration"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_wp_stola_search.search",
  "inputs": {
    "search": "exploration",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://wp.stolaf.edu.

