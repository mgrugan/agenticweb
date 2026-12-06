# Childsplay

The official website of Childsplay: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://childsplayaz.org
- **API:** https://childsplayaz.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Childsplay

`social.usnonprofit_childspl_news.search` · `GET /posts` · passed 3/3 live tests, ~2053 ms

Latest news, announcements and notices published on the official website of Childsplay, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_childspl_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Childsplay

`social.usnonprofit_childspl_pages.search` · `GET /pages` · passed 3/3 live tests, ~2507 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Childsplay.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_childspl_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Childsplay

`social.usnonprofit_childspl_search.search` · `GET /search` · passed 3/3 live tests, ~1516 ms

Search all news and pages on the official website of Childsplay and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"managing"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_childspl_search.search",
  "inputs": {
    "search": "managing",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://childsplayaz.org.

