# The First National Bank of Arenzville

The official website of The First National Bank of Arenzville (Arenzville, IL): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.fnbarenzville.com
- **API:** https://www.fnbarenzville.com/wp-json/wp/v2
- **robots.txt:** 13 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The First National Bank of Arenzville

`finance.usbank_fnbarenzville_news.search` · `GET /posts` · passed 3/3 live tests, ~1410 ms

Latest news, announcements and notices published on the official website of The First National Bank of Arenzville (Arenzville, IL), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_fnbarenzville_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The First National Bank of Arenzville

`finance.usbank_fnbarenzville_pages.search` · `GET /pages` · passed 3/3 live tests, ~1083 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The First National Bank of Arenzville (Arenzville, IL).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_fnbarenzville_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The First National Bank of Arenz…

`finance.usbank_fnbarenzville_search.search` · `GET /search` · passed 3/3 live tests, ~1402 ms

Search all news and pages on the official website of The First National Bank of Arenzville (Arenzville, IL) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"jacksonville"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_fnbarenzville_search.search",
  "inputs": {
    "search": "jacksonville",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.fnbarenzville.com.

