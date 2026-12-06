# New Jersey Institute for Social Justice

The official website of New Jersey Institute for Social Justice: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://njisj.org
- **API:** https://njisj.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from New Jersey Institute for Social Justice

`social.usnonprofit_njisj_news.search` · `GET /posts` · passed 3/3 live tests, ~1094 ms

Latest news, announcements and notices published on the official website of New Jersey Institute for Social Justice, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_njisj_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of New Jersey Institute for Social Justice

`social.usnonprofit_njisj_pages.search` · `GET /pages` · passed 3/3 live tests, ~1586 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of New Jersey Institute for Social Justice.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_njisj_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of New Jersey Institute for Social …

`social.usnonprofit_njisj_search.search` · `GET /search` · passed 3/3 live tests, ~1146 ms

Search all news and pages on the official website of New Jersey Institute for Social Justice and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"reparations"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_njisj_search.search",
  "inputs": {
    "search": "reparations",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://njisj.org.

