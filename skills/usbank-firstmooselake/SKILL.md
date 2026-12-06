# The First National Bank of Moose Lake

The official website of The First National Bank of Moose Lake (Moose Lake, MN): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.firstmooselake.com
- **API:** https://www.firstmooselake.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The First National Bank of Moose Lake

`finance.usbank_firstmooselak_news.search` · `GET /posts` · passed 3/3 live tests, ~1016 ms

Latest news, announcements and notices published on the official website of The First National Bank of Moose Lake (Moose Lake, MN), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_firstmooselak_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The First National Bank of Moose Lake

`finance.usbank_firstmooselak_pages.search` · `GET /pages` · passed 3/3 live tests, ~1721 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The First National Bank of Moose Lake (Moose Lake, MN).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_firstmooselak_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The First National Bank of Moose…

`finance.usbank_firstmooselak_search.search` · `GET /search` · passed 3/3 live tests, ~744 ms

Search all news and pages on the official website of The First National Bank of Moose Lake (Moose Lake, MN) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"grandparent"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_firstmooselak_search.search",
  "inputs": {
    "search": "grandparent",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.firstmooselake.com.

