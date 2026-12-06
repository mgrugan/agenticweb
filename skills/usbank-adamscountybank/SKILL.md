# Adams County Bank

The official website of Adams County Bank (Kenesaw, NE): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://adamscountybank.net
- **API:** https://adamscountybank.net/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Adams County Bank

`finance.usbank_adamscountyba_news.search` · `GET /posts` · passed 3/3 live tests, ~375 ms

Latest news, announcements and notices published on the official website of Adams County Bank (Kenesaw, NE), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_adamscountyba_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Adams County Bank

`finance.usbank_adamscountyba_pages.search` · `GET /pages` · passed 3/3 live tests, ~4139 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Adams County Bank (Kenesaw, NE).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_adamscountyba_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Adams County Bank

`finance.usbank_adamscountyba_search.search` · `GET /search` · passed 3/3 live tests, ~1660 ms

Search all news and pages on the official website of Adams County Bank (Kenesaw, NE) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"president"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_adamscountyba_search.search",
  "inputs": {
    "search": "president",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://adamscountybank.net.

