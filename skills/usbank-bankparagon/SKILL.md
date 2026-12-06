# Paragon Bank

The official website of Paragon Bank (Memphis, TN): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.bankparagon.com
- **API:** https://www.bankparagon.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Paragon Bank

`finance.usbank_bankparagon_news.search` · `GET /posts` · passed 3/3 live tests, ~1106 ms

Latest news, announcements and notices published on the official website of Paragon Bank (Memphis, TN), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_bankparagon_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Paragon Bank

`finance.usbank_bankparagon_pages.search` · `GET /pages` · passed 3/3 live tests, ~1411 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Paragon Bank (Memphis, TN).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_bankparagon_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Paragon Bank

`finance.usbank_bankparagon_search.search` · `GET /search` · passed 3/3 live tests, ~1691 ms

Search all news and pages on the official website of Paragon Bank (Memphis, TN) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"coming"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_bankparagon_search.search",
  "inputs": {
    "search": "coming",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.bankparagon.com.

