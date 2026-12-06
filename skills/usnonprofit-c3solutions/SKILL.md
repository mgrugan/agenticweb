# Conservative Coalition for Climate Solutions

The official website of Conservative Coalition for Climate Solutions: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://c3solutions.org
- **API:** https://c3solutions.org/wp-json/wp/v2
- **robots.txt:** 5 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Conservative Coalition for Climate Solutions

`social.usnonprofit_c3soluti_news.search` · `GET /posts` · passed 3/3 live tests, ~1414 ms

Latest news, announcements and notices published on the official website of Conservative Coalition for Climate Solutions, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_c3soluti_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Conservative Coalition for Climate Solu…

`social.usnonprofit_c3soluti_pages.search` · `GET /pages` · passed 3/3 live tests, ~1639 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Conservative Coalition for Climate Solutions.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_c3soluti_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Conservative Coalition for Clima…

`social.usnonprofit_c3soluti_search.search` · `GET /search` · passed 3/3 live tests, ~1635 ms

Search all news and pages on the official website of Conservative Coalition for Climate Solutions and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"permitting"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_c3soluti_search.search",
  "inputs": {
    "search": "permitting",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://c3solutions.org.

