# Arizona Private Education Scholarship Fund

The official website of Arizona Private Education Scholarship Fund: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.apesf.org
- **API:** https://www.apesf.org/wp-json/wp/v2
- **robots.txt:** 24 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Arizona Private Education Scholarship Fund

`social.usnonprofit_apesf_news.search` · `GET /posts` · passed 3/3 live tests, ~620 ms

Latest news, announcements and notices published on the official website of Arizona Private Education Scholarship Fund, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_apesf_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Arizona Private Education Scholarship Fund

`social.usnonprofit_apesf_pages.search` · `GET /pages` · passed 3/3 live tests, ~1529 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Arizona Private Education Scholarship Fund.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_apesf_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Arizona Private Education Schola…

`social.usnonprofit_apesf_search.search` · `GET /search` · passed 3/3 live tests, ~797 ms

Search all news and pages on the official website of Arizona Private Education Scholarship Fund and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"share"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_apesf_search.search",
  "inputs": {
    "search": "share",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.apesf.org.

