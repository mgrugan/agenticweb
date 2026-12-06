# National Committee on US‒China Relations

The official website of National Committee on US‒China Relations: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.ncuscr.org
- **API:** https://www.ncuscr.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from National Committee on US‒China Relations

`social.usnonprofit_ncuscr_news.search` · `GET /posts` · passed 3/3 live tests, ~439 ms

Latest news, announcements and notices published on the official website of National Committee on US‒China Relations, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ncuscr_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of National Committee on US‒China Relations

`social.usnonprofit_ncuscr_pages.search` · `GET /pages` · passed 3/3 live tests, ~1188 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of National Committee on US‒China Relations.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ncuscr_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of National Committee on US‒China R…

`social.usnonprofit_ncuscr_search.search` · `GET /search` · passed 3/3 live tests, ~1227 ms

Search all news and pages on the official website of National Committee on US‒China Relations and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"schwarzman"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_ncuscr_search.search",
  "inputs": {
    "search": "schwarzman",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ncuscr.org.

