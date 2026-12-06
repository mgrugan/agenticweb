# First National Bank of Scotia

The official website of First National Bank of Scotia (Scotia, NY): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://firstscotia.com
- **API:** https://firstscotia.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from First National Bank of Scotia

`finance.usbank_firstscotia_news.search` · `GET /posts` · passed 3/3 live tests, ~2004 ms

Latest news, announcements and notices published on the official website of First National Bank of Scotia (Scotia, NY), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_firstscotia_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of First National Bank of Scotia

`finance.usbank_firstscotia_pages.search` · `GET /pages` · passed 3/3 live tests, ~1728 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of First National Bank of Scotia (Scotia, NY).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_firstscotia_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of First National Bank of Scotia

`finance.usbank_firstscotia_search.search` · `GET /search` · passed 3/3 live tests, ~1398 ms

Search all news and pages on the official website of First National Bank of Scotia (Scotia, NY) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"leadership"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_firstscotia_search.search",
  "inputs": {
    "search": "leadership",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://firstscotia.com.

