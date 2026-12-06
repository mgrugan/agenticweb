# Center for Investigative Reporting

The official website of Center for Investigative Reporting: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.cir.org
- **API:** https://www.cir.org/wp-json/wp/v2
- **robots.txt:** 5 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Center for Investigative Reporting

`social.usnonprofit_cir_news.search` · `GET /posts` · passed 3/3 live tests, ~1179 ms

Latest news, announcements and notices published on the official website of Center for Investigative Reporting, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cir_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Center for Investigative Reporting

`social.usnonprofit_cir_search.search` · `GET /search` · passed 3/3 live tests, ~1365 ms

Search all news and pages on the official website of Center for Investigative Reporting and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"benefits"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_cir_search.search",
  "inputs": {
    "search": "benefits",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.cir.org.

## Not used

- `/pages`: failed live test: empty list

