# ESB Bank

The official website of ESB Bank (Caledonia, MN): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.esbbanking.com
- **API:** https://www.esbbanking.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from ESB Bank

`finance.usbank_esbbanking_news.search` · `GET /posts` · passed 3/3 live tests, ~2572 ms

Latest news, announcements and notices published on the official website of ESB Bank (Caledonia, MN), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_esbbanking_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of ESB Bank

`finance.usbank_esbbanking_pages.search` · `GET /pages` · passed 3/3 live tests, ~4108 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of ESB Bank (Caledonia, MN).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_esbbanking_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of ESB Bank

`finance.usbank_esbbanking_search.search` · `GET /search` · passed 3/3 live tests, ~4170 ms

Search all news and pages on the official website of ESB Bank (Caledonia, MN) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"money"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_esbbanking_search.search",
  "inputs": {
    "search": "money",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.esbbanking.com.

