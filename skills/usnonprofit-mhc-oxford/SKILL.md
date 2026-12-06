# Masonic Home for Children at Oxford

The official website of Masonic Home for Children at Oxford: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.mhc-oxford.org
- **API:** https://www.mhc-oxford.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply, crawl delay 30s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find pages on the official website of Masonic Home for Children at Oxford

`social.usnonprofit_mhc_oxfo_pages.search` · `GET /pages` · passed 3/3 live tests, ~3677 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Masonic Home for Children at Oxford.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_mhc_oxfo_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Masonic Home for Children at Oxford

`social.usnonprofit_mhc_oxfo_search.search` · `GET /search` · passed 3/3 live tests, ~1778 ms

Search all news and pages on the official website of Masonic Home for Children at Oxford and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"executive"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_mhc_oxfo_search.search",
  "inputs": {
    "search": "executive",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.mhc-oxford.org.

## Not used

- `/posts`: failed live test: HTTP 503

