# Louisiana Water Resources Research Institute

The official website of Louisiana Water Resources Research Institute: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://lwrri.lsu.edu
- **API:** https://lwrri.lsu.edu/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Louisiana Water Resources Research Institute

`social.usnonprofit_lwrri_ls_news.search` · `GET /posts` · passed 3/3 live tests, ~915 ms

Latest news, announcements and notices published on the official website of Louisiana Water Resources Research Institute, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_lwrri_ls_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Louisiana Water Resources Research Inst…

`social.usnonprofit_lwrri_ls_pages.search` · `GET /pages` · passed 3/3 live tests, ~1252 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Louisiana Water Resources Research Institute.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_lwrri_ls_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Louisiana Water Resources Resear…

`social.usnonprofit_lwrri_ls_search.search` · `GET /search` · passed 3/3 live tests, ~1508 ms

Search all news and pages on the official website of Louisiana Water Resources Research Institute and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"feedback"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_lwrri_ls_search.search",
  "inputs": {
    "search": "feedback",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://lwrri.lsu.edu.
Publishes llms.txt.

