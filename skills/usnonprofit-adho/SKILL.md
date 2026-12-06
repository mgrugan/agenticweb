# Alliance of Digital Humanities Organizations

The official website of Alliance of Digital Humanities Organizations: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://adho.org
- **API:** https://adho.org/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Alliance of Digital Humanities Organizations

`social.usnonprofit_adho_news.search` · `GET /posts` · passed 3/3 live tests, ~874 ms

Latest news, announcements and notices published on the official website of Alliance of Digital Humanities Organizations, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_adho_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Alliance of Digital Humanities Organiza…

`social.usnonprofit_adho_pages.search` · `GET /pages` · passed 3/3 live tests, ~1124 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Alliance of Digital Humanities Organizations.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_adho_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Alliance of Digital Humanities O…

`social.usnonprofit_adho_search.search` · `GET /search` · passed 3/3 live tests, ~856 ms

Search all news and pages on the official website of Alliance of Digital Humanities Organizations and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"creativity"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_adho_search.search",
  "inputs": {
    "search": "creativity",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://adho.org.

