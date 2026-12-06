# First United Bank

The official website of First United Bank (Park River, ND): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.firstunitedonline.com
- **API:** https://www.firstunitedonline.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from First United Bank

`finance.usbank_firstunitedon_news.search` · `GET /posts` · passed 3/3 live tests, ~2618 ms

Latest news, announcements and notices published on the official website of First United Bank (Park River, ND), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_firstunitedon_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of First United Bank

`finance.usbank_firstunitedon_pages.search` · `GET /pages` · passed 3/3 live tests, ~5492 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of First United Bank (Park River, ND).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_firstunitedon_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of First United Bank

`finance.usbank_firstunitedon_search.search` · `GET /search` · passed 3/3 live tests, ~3705 ms

Search all news and pages on the official website of First United Bank (Park River, ND) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"united"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_firstunitedon_search.search",
  "inputs": {
    "search": "united",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.firstunitedonline.com.

