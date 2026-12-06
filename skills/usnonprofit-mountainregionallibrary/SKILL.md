# Mountain Regional Library System

The official website of Mountain Regional Library System: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.mountainregionallibrary.org
- **API:** https://www.mountainregionallibrary.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Mountain Regional Library System

`social.usnonprofit_mountain_news.search` · `GET /posts` · passed 3/3 live tests, ~7458 ms

Latest news, announcements and notices published on the official website of Mountain Regional Library System, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_mountain_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Mountain Regional Library System

`social.usnonprofit_mountain_pages.search` · `GET /pages` · passed 3/3 live tests, ~5936 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Mountain Regional Library System.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_mountain_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Mountain Regional Library System

`social.usnonprofit_mountain_search.search` · `GET /search` · passed 3/3 live tests, ~3348 ms

Search all news and pages on the official website of Mountain Regional Library System and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"intricacies"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_mountain_search.search",
  "inputs": {
    "search": "intricacies",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.mountainregionallibrary.org.

