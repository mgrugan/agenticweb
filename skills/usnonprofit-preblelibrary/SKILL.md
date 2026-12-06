# Preble County District Library

The official website of Preble County District Library: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.preblelibrary.org
- **API:** https://www.preblelibrary.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Preble County District Library

`social.usnonprofit_prebleli_news.search` · `GET /posts` · passed 3/3 live tests, ~1216 ms

Latest news, announcements and notices published on the official website of Preble County District Library, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_prebleli_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Preble County District Library

`social.usnonprofit_prebleli_pages.search` · `GET /pages` · passed 3/3 live tests, ~1072 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Preble County District Library.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_prebleli_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Preble County District Library

`social.usnonprofit_prebleli_search.search` · `GET /search` · passed 3/3 live tests, ~1578 ms

Search all news and pages on the official website of Preble County District Library and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"preble"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_prebleli_search.search",
  "inputs": {
    "search": "preble",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.preblelibrary.org.

