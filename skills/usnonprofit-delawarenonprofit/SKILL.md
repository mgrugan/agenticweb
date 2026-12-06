# Delaware Alliance for Nonprofit Advancement

The official website of Delaware Alliance for Nonprofit Advancement: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://delawarenonprofit.org
- **API:** https://delawarenonprofit.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Delaware Alliance for Nonprofit Advancement

`social.usnonprofit_delaware_news.search` · `GET /posts` · passed 3/3 live tests, ~996 ms

Latest news, announcements and notices published on the official website of Delaware Alliance for Nonprofit Advancement, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_delaware_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Delaware Alliance for Nonprofit Advance…

`social.usnonprofit_delaware_pages.search` · `GET /pages` · passed 3/3 live tests, ~1569 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Delaware Alliance for Nonprofit Advancement.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_delaware_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Delaware Alliance for Nonprofit …

`social.usnonprofit_delaware_search.search` · `GET /search` · passed 3/3 live tests, ~986 ms

Search all news and pages on the official website of Delaware Alliance for Nonprofit Advancement and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"nonprofit"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_delaware_search.search",
  "inputs": {
    "search": "nonprofit",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://delawarenonprofit.org.

