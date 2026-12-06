# National Intercollegiate Rugby Association

The official website of National Intercollegiate Rugby Association: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://nira.rugby
- **API:** https://nira.rugby/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from National Intercollegiate Rugby Association

`social.usnonprofit_nira_rug_news.search` · `GET /posts` · passed 3/3 live tests, ~912 ms

Latest news, announcements and notices published on the official website of National Intercollegiate Rugby Association, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_nira_rug_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of National Intercollegiate Rugby Association

`social.usnonprofit_nira_rug_pages.search` · `GET /pages` · passed 3/3 live tests, ~1576 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of National Intercollegiate Rugby Association.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_nira_rug_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of National Intercollegiate Rugby A…

`social.usnonprofit_nira_rug_search.search` · `GET /search` · passed 3/3 live tests, ~1385 ms

Search all news and pages on the official website of National Intercollegiate Rugby Association and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"championships"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_nira_rug_search.search",
  "inputs": {
    "search": "championships",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://nira.rugby.

