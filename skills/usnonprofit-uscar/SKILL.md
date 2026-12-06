# United States Council for Automotive Research

The official website of United States Council for Automotive Research: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://uscar.org
- **API:** https://uscar.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from United States Council for Automotive Research

`social.usnonprofit_uscar_news.search` · `GET /posts` · passed 3/3 live tests, ~1107 ms

Latest news, announcements and notices published on the official website of United States Council for Automotive Research, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_uscar_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of United States Council for Automotive Re…

`social.usnonprofit_uscar_pages.search` · `GET /pages` · passed 3/3 live tests, ~1054 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of United States Council for Automotive Research.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_uscar_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of United States Council for Automo…

`social.usnonprofit_uscar_search.search` · `GET /search` · passed 3/3 live tests, ~1070 ms

Search all news and pages on the official website of United States Council for Automotive Research and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"manufacturing"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_uscar_search.search",
  "inputs": {
    "search": "manufacturing",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://uscar.org.

