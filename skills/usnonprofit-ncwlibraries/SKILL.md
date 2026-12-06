# NCW Libraries

The official website of NCW Libraries: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.ncwlibraries.org
- **API:** https://www.ncwlibraries.org/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from NCW Libraries

`social.usnonprofit_ncwlibra_news.search` · `GET /posts` · passed 3/3 live tests, ~1247 ms

Latest news, announcements and notices published on the official website of NCW Libraries, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ncwlibra_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of NCW Libraries

`social.usnonprofit_ncwlibra_pages.search` · `GET /pages` · passed 3/3 live tests, ~2026 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of NCW Libraries.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ncwlibra_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of NCW Libraries

`social.usnonprofit_ncwlibra_search.search` · `GET /search` · passed 3/3 live tests, ~1771 ms

Search all news and pages on the official website of NCW Libraries and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"libraries"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_ncwlibra_search.search",
  "inputs": {
    "search": "libraries",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ncwlibraries.org.

