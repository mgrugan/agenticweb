# NewBridges Immigrant Resource Center

The official website of NewBridges Immigrant Resource Center: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://newbridgesirc.org
- **API:** https://newbridgesirc.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from NewBridges Immigrant Resource Center

`social.usnonprofit_newbridg_news.search` · `GET /posts` · passed 3/3 live tests, ~1029 ms

Latest news, announcements and notices published on the official website of NewBridges Immigrant Resource Center, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_newbridg_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of NewBridges Immigrant Resource Center

`social.usnonprofit_newbridg_pages.search` · `GET /pages` · passed 3/3 live tests, ~1088 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of NewBridges Immigrant Resource Center.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_newbridg_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of NewBridges Immigrant Resource Ce…

`social.usnonprofit_newbridg_search.search` · `GET /search` · passed 3/3 live tests, ~912 ms

Search all news and pages on the official website of NewBridges Immigrant Resource Center and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"newbridges"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_newbridg_search.search",
  "inputs": {
    "search": "newbridges",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://newbridgesirc.org.

