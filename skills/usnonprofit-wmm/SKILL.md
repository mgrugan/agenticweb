# Women Make Movies

The official website of Women Make Movies: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.wmm.com
- **API:** https://www.wmm.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Women Make Movies

`social.usnonprofit_wmm_news.search` · `GET /posts` · passed 3/3 live tests, ~2528 ms

Latest news, announcements and notices published on the official website of Women Make Movies, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_wmm_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Women Make Movies

`social.usnonprofit_wmm_pages.search` · `GET /pages` · passed 3/3 live tests, ~2131 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Women Make Movies.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_wmm_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Women Make Movies

`social.usnonprofit_wmm_search.search` · `GET /search` · passed 3/3 live tests, ~2201 ms

Search all news and pages on the official website of Women Make Movies and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"filmmakers"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_wmm_search.search",
  "inputs": {
    "search": "filmmakers",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.wmm.com.

