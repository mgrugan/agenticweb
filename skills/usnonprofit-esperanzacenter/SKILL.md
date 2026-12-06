# Esperanza Peace and Justice Center

The official website of Esperanza Peace and Justice Center: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.esperanzacenter.org
- **API:** https://www.esperanzacenter.org/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Esperanza Peace and Justice Center

`social.usnonprofit_esperanz_news.search` · `GET /posts` · passed 3/3 live tests, ~1102 ms

Latest news, announcements and notices published on the official website of Esperanza Peace and Justice Center, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_esperanz_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Esperanza Peace and Justice Center

`social.usnonprofit_esperanz_pages.search` · `GET /pages` · passed 3/3 live tests, ~893 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Esperanza Peace and Justice Center.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_esperanz_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Esperanza Peace and Justice Center

`social.usnonprofit_esperanz_search.search` · `GET /search` · passed 3/3 live tests, ~1036 ms

Search all news and pages on the official website of Esperanza Peace and Justice Center and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"esperanza"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_esperanz_search.search",
  "inputs": {
    "search": "esperanza",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.esperanzacenter.org.

