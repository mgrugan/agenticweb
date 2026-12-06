# North Carolina Theatre Conference

The official website of North Carolina Theatre Conference: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://nctc.org
- **API:** https://nctc.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from North Carolina Theatre Conference

`social.usnonprofit_nctc_news.search` · `GET /posts` · passed 3/3 live tests, ~836 ms

Latest news, announcements and notices published on the official website of North Carolina Theatre Conference, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_nctc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of North Carolina Theatre Conference

`social.usnonprofit_nctc_pages.search` · `GET /pages` · passed 3/3 live tests, ~994 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of North Carolina Theatre Conference.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_nctc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of North Carolina Theatre Conference

`social.usnonprofit_nctc_search.search` · `GET /search` · passed 3/3 live tests, ~1092 ms

Search all news and pages on the official website of North Carolina Theatre Conference and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"announces"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_nctc_search.search",
  "inputs": {
    "search": "announces",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://nctc.org.

