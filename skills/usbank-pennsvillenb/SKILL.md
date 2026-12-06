# The Pennsville National Bank

The official website of The Pennsville National Bank (Pennsville, NJ): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.pennsvillenb.com
- **API:** https://www.pennsvillenb.com/wp-json/wp/v2
- **robots.txt:** 19 rules apply, crawl delay 15s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Pennsville National Bank

`finance.usbank_pennsvillenb_news.search` · `GET /posts` · passed 3/3 live tests, ~3791 ms

Latest news, announcements and notices published on the official website of The Pennsville National Bank (Pennsville, NJ), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_pennsvillenb_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Pennsville National Bank

`finance.usbank_pennsvillenb_pages.search` · `GET /pages` · passed 3/3 live tests, ~2306 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Pennsville National Bank (Pennsville, NJ).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_pennsvillenb_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Pennsville National Bank

`finance.usbank_pennsvillenb_search.search` · `GET /search` · passed 3/3 live tests, ~1533 ms

Search all news and pages on the official website of The Pennsville National Bank (Pennsville, NJ) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"gloucester"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_pennsvillenb_search.search",
  "inputs": {
    "search": "gloucester",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.pennsvillenb.com.

