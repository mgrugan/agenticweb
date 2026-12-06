# The Bennington State Bank

The official website of The Bennington State Bank (Salina, KS): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://bsbks.com
- **API:** https://bsbks.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Bennington State Bank

`finance.usbank_bsbks_news.search` · `GET /posts` · passed 3/3 live tests, ~3281 ms

Latest news, announcements and notices published on the official website of The Bennington State Bank (Salina, KS), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_bsbks_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Bennington State Bank

`finance.usbank_bsbks_pages.search` · `GET /pages` · passed 3/3 live tests, ~2414 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Bennington State Bank (Salina, KS).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_bsbks_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Bennington State Bank

`finance.usbank_bsbks_search.search` · `GET /search` · passed 3/3 live tests, ~1700 ms

Search all news and pages on the official website of The Bennington State Bank (Salina, KS) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"christmas"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_bsbks_search.search",
  "inputs": {
    "search": "christmas",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://bsbks.com.

