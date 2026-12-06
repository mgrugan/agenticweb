# The First National Bank of Absecon

The official website of The First National Bank of Absecon (Absecon, NJ): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://fnbabsecon.com
- **API:** https://fnbabsecon.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The First National Bank of Absecon

`finance.usbank_fnbabsecon_news.search` · `GET /posts` · passed 3/3 live tests, ~2440 ms

Latest news, announcements and notices published on the official website of The First National Bank of Absecon (Absecon, NJ), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_fnbabsecon_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The First National Bank of Absecon

`finance.usbank_fnbabsecon_pages.search` · `GET /pages` · passed 3/3 live tests, ~1728 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The First National Bank of Absecon (Absecon, NJ).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_fnbabsecon_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The First National Bank of Absecon

`finance.usbank_fnbabsecon_search.search` · `GET /search` · passed 3/3 live tests, ~1366 ms

Search all news and pages on the official website of The First National Bank of Absecon (Absecon, NJ) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"declares"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_fnbabsecon_search.search",
  "inputs": {
    "search": "declares",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://fnbabsecon.com.
Publishes llms.txt.

