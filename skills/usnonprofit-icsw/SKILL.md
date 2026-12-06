# The Institute for Clinical Social Work

The official website of The Institute for Clinical Social Work: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.icsw.edu
- **API:** https://www.icsw.edu/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Institute for Clinical Social Work

`social.usnonprofit_icsw_news.search` · `GET /posts` · passed 3/3 live tests, ~1209 ms

Latest news, announcements and notices published on the official website of The Institute for Clinical Social Work, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_icsw_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Institute for Clinical Social Work

`social.usnonprofit_icsw_pages.search` · `GET /pages` · passed 3/3 live tests, ~1121 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Institute for Clinical Social Work.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_icsw_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Institute for Clinical Socia…

`social.usnonprofit_icsw_search.search` · `GET /search` · passed 3/3 live tests, ~1079 ms

Search all news and pages on the official website of The Institute for Clinical Social Work and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"emergency"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_icsw_search.search",
  "inputs": {
    "search": "emergency",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.icsw.edu.

