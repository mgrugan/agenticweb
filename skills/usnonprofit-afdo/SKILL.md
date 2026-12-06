# Association of Food and Drug Officials

The official website of Association of Food and Drug Officials: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.afdo.org
- **API:** https://www.afdo.org/wp-json/wp/v2
- **robots.txt:** 12 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Association of Food and Drug Officials

`social.usnonprofit_afdo_news.search` · `GET /posts` · passed 3/3 live tests, ~2288 ms

Latest news, announcements and notices published on the official website of Association of Food and Drug Officials, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_afdo_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Association of Food and Drug Officials

`social.usnonprofit_afdo_pages.search` · `GET /pages` · passed 3/3 live tests, ~334 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Association of Food and Drug Officials.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_afdo_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Association of Food and Drug Off…

`social.usnonprofit_afdo_search.search` · `GET /search` · passed 3/3 live tests, ~350 ms

Search all news and pages on the official website of Association of Food and Drug Officials and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"register"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_afdo_search.search",
  "inputs": {
    "search": "register",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.afdo.org.

