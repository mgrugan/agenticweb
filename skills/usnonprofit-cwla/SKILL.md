# Child Welfare League of America

The official website of Child Welfare League of America: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.cwla.org
- **API:** https://www.cwla.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Child Welfare League of America

`social.usnonprofit_cwla_news.search` · `GET /posts` · passed 3/3 live tests, ~702 ms

Latest news, announcements and notices published on the official website of Child Welfare League of America, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cwla_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Child Welfare League of America

`social.usnonprofit_cwla_pages.search` · `GET /pages` · passed 3/3 live tests, ~6145 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Child Welfare League of America.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cwla_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Child Welfare League of America

`social.usnonprofit_cwla_search.search` · `GET /search` · passed 3/3 live tests, ~5013 ms

Search all news and pages on the official website of Child Welfare League of America and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"workforce"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_cwla_search.search",
  "inputs": {
    "search": "workforce",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.cwla.org.

