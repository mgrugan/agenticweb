# James Dobson Family Institute

The official website of James Dobson Family Institute: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://drjamesdobson.org
- **API:** https://drjamesdobson.org/wp-json/wp/v2
- **robots.txt:** 9 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from James Dobson Family Institute

`social.usnonprofit_drjamesd_news.search` · `GET /posts` · passed 3/3 live tests, ~1276 ms

Latest news, announcements and notices published on the official website of James Dobson Family Institute, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_drjamesd_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of James Dobson Family Institute

`social.usnonprofit_drjamesd_pages.search` · `GET /pages` · passed 3/3 live tests, ~1727 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of James Dobson Family Institute.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_drjamesd_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of James Dobson Family Institute

`social.usnonprofit_drjamesd_search.search` · `GET /search` · passed 3/3 live tests, ~2164 ms

Search all news and pages on the official website of James Dobson Family Institute and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"independence"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_drjamesd_search.search",
  "inputs": {
    "search": "independence",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://drjamesdobson.org.

