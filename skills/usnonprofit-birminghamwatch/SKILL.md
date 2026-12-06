# Alabama Initiative for Independent Journalism

The official website of Alabama Initiative for Independent Journalism: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.birminghamwatch.org
- **API:** https://www.birminghamwatch.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Alabama Initiative for Independent Journalism

`social.usnonprofit_birmingh_news.search` · `GET /posts` · passed 3/3 live tests, ~2648 ms

Latest news, announcements and notices published on the official website of Alabama Initiative for Independent Journalism, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_birmingh_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Alabama Initiative for Independent Jour…

`social.usnonprofit_birmingh_pages.search` · `GET /pages` · passed 3/3 live tests, ~1497 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Alabama Initiative for Independent Journalism.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_birmingh_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Alabama Initiative for Independe…

`social.usnonprofit_birmingh_search.search` · `GET /search` · passed 3/3 live tests, ~2045 ms

Search all news and pages on the official website of Alabama Initiative for Independent Journalism and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"disappointments"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_birmingh_search.search",
  "inputs": {
    "search": "disappointments",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.birminghamwatch.org.

