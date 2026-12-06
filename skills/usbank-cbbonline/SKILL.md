# Community Bankers' Bank

The official website of Community Bankers' Bank (Midlothian, VA): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://cbbonline.com
- **API:** https://cbbonline.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Community Bankers' Bank

`finance.usbank_cbbonline_news.search` · `GET /posts` · passed 3/3 live tests, ~1688 ms

Latest news, announcements and notices published on the official website of Community Bankers' Bank (Midlothian, VA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_cbbonline_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Community Bankers' Bank

`finance.usbank_cbbonline_pages.search` · `GET /pages` · passed 3/3 live tests, ~2458 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Community Bankers' Bank (Midlothian, VA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_cbbonline_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Community Bankers' Bank

`finance.usbank_cbbonline_search.search` · `GET /search` · passed 3/3 live tests, ~1577 ms

Search all news and pages on the official website of Community Bankers' Bank (Midlothian, VA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"community"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_cbbonline_search.search",
  "inputs": {
    "search": "community",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://cbbonline.com.

