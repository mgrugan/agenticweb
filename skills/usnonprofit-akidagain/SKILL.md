# A Kid Again

The official website of A Kid Again: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.akidagain.org
- **API:** https://www.akidagain.org/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from A Kid Again

`social.usnonprofit_akidagai_news.search` · `GET /posts` · passed 3/3 live tests, ~1751 ms

Latest news, announcements and notices published on the official website of A Kid Again, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_akidagai_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of A Kid Again

`social.usnonprofit_akidagai_pages.search` · `GET /pages` · passed 3/3 live tests, ~1866 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of A Kid Again.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_akidagai_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of A Kid Again

`social.usnonprofit_akidagai_search.search` · `GET /search` · passed 3/3 live tests, ~1546 ms

Search all news and pages on the official website of A Kid Again and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"carolinas"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_akidagai_search.search",
  "inputs": {
    "search": "carolinas",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.akidagain.org.

