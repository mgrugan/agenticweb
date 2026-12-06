# FiftyForward

The official website of FiftyForward: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://fiftyforward.org
- **API:** https://fiftyforward.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from FiftyForward

`social.usnonprofit_fiftyfor_news.search` · `GET /posts` · passed 3/3 live tests, ~1011 ms

Latest news, announcements and notices published on the official website of FiftyForward, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_fiftyfor_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of FiftyForward

`social.usnonprofit_fiftyfor_pages.search` · `GET /pages` · passed 3/3 live tests, ~462 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of FiftyForward.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_fiftyfor_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of FiftyForward

`social.usnonprofit_fiftyfor_search.search` · `GET /search` · passed 3/3 live tests, ~408 ms

Search all news and pages on the official website of FiftyForward and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"volunteer"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_fiftyfor_search.search",
  "inputs": {
    "search": "volunteer",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://fiftyforward.org.

