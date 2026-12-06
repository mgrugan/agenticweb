# 100Reporters

The official website of 100Reporters: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://100r.org
- **API:** https://100r.org/wp-json/wp/v2
- **robots.txt:** 15 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from 100Reporters

`social.usnonprofit_100r_news.search` · `GET /posts` · passed 3/3 live tests, ~1848 ms

Latest news, announcements and notices published on the official website of 100Reporters, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_100r_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of 100Reporters

`social.usnonprofit_100r_pages.search` · `GET /pages` · passed 3/3 live tests, ~1887 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of 100Reporters.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_100r_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of 100Reporters

`social.usnonprofit_100r_search.search` · `GET /search` · passed 3/3 live tests, ~1759 ms

Search all news and pages on the official website of 100Reporters and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"united"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_100r_search.search",
  "inputs": {
    "search": "united",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://100r.org.

