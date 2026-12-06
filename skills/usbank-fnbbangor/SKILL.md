# The First National Bank of Bangor

The official website of The First National Bank of Bangor (Bangor, WI): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.fnbbangor.net
- **API:** https://www.fnbbangor.net/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The First National Bank of Bangor

`finance.usbank_fnbbangor_news.search` · `GET /posts` · passed 3/3 live tests, ~1606 ms

Latest news, announcements and notices published on the official website of The First National Bank of Bangor (Bangor, WI), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_fnbbangor_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The First National Bank of Bangor

`finance.usbank_fnbbangor_pages.search` · `GET /pages` · passed 3/3 live tests, ~4488 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The First National Bank of Bangor (Bangor, WI).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_fnbbangor_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The First National Bank of Bangor

`finance.usbank_fnbbangor_search.search` · `GET /search` · passed 3/3 live tests, ~3699 ms

Search all news and pages on the official website of The First National Bank of Bangor (Bangor, WI) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"celebrates"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_fnbbangor_search.search",
  "inputs": {
    "search": "celebrates",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.fnbbangor.net.

