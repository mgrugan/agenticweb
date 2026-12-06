# The First Citizens National Bank of Upper Sandusky

The official website of The First Citizens National Bank of Upper Sandusky (Upper Sandusky, OH): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.firstcitizensnational.com
- **API:** https://www.firstcitizensnational.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The First Citizens National Bank of Upper …

`finance.usbank_firstcitizens_news.search` · `GET /posts` · passed 3/3 live tests, ~2415 ms

Latest news, announcements and notices published on the official website of The First Citizens National Bank of Upper Sandusky (Upper Sandusky, OH), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_firstcitizens_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The First Citizens National Bank of Upp…

`finance.usbank_firstcitizens_pages.search` · `GET /pages` · passed 3/3 live tests, ~1719 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The First Citizens National Bank of Upper Sandusky (Upper Sandusky, OH).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_firstcitizens_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The First Citizens National Bank…

`finance.usbank_firstcitizens_search.search` · `GET /search` · passed 3/3 live tests, ~2107 ms

Search all news and pages on the official website of The First Citizens National Bank of Upper Sandusky (Upper Sandusky, OH) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"citizens"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_firstcitizens_search.search",
  "inputs": {
    "search": "citizens",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.firstcitizensnational.com.

