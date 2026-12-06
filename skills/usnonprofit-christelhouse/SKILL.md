# Christel House International

The official website of Christel House International: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.christelhouse.org
- **API:** https://www.christelhouse.org/wp-json/wp/v2
- **robots.txt:** 5 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Christel House International

`social.usnonprofit_christel_news.search` · `GET /posts` · passed 3/3 live tests, ~1031 ms

Latest news, announcements and notices published on the official website of Christel House International, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_christel_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Christel House International

`social.usnonprofit_christel_pages.search` · `GET /pages` · passed 3/3 live tests, ~1897 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Christel House International.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_christel_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Christel House International

`social.usnonprofit_christel_search.search` · `GET /search` · passed 3/3 live tests, ~1091 ms

Search all news and pages on the official website of Christel House International and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"competitions"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_christel_search.search",
  "inputs": {
    "search": "competitions",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.christelhouse.org.
Publishes llms.txt.

