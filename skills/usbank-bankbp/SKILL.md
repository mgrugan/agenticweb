# Bank of Brookfield - Purdin, National Association

The official website of Bank of Brookfield - Purdin, National Association (Brookfield, MO): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.bankbp.com
- **API:** https://www.bankbp.com/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 30s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Bank of Brookfield - Purdin, National Asso…

`finance.usbank_bankbp_news.search` · `GET /posts` · passed 3/3 live tests, ~2516 ms

Latest news, announcements and notices published on the official website of Bank of Brookfield - Purdin, National Association (Brookfield, MO), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_bankbp_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Bank of Brookfield - Purdin, National A…

`finance.usbank_bankbp_pages.search` · `GET /pages` · passed 3/3 live tests, ~5069 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Bank of Brookfield - Purdin, National Association (Brookfield, MO).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_bankbp_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Bank of Brookfield - Purdin, Nat…

`finance.usbank_bankbp_search.search` · `GET /search` · passed 3/3 live tests, ~880 ms

Search all news and pages on the official website of Bank of Brookfield - Purdin, National Association (Brookfield, MO) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_bankbp_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.bankbp.com.

