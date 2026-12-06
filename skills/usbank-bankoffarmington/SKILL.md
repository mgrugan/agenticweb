# Bank of Farmington

The official website of Bank of Farmington (Farmington, IL): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.bankoffarmington.com
- **API:** https://www.bankoffarmington.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Bank of Farmington

`finance.usbank_bankoffarming_news.search` · `GET /posts` · passed 3/3 live tests, ~718 ms

Latest news, announcements and notices published on the official website of Bank of Farmington (Farmington, IL), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_bankoffarming_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Bank of Farmington

`finance.usbank_bankoffarming_pages.search` · `GET /pages` · passed 3/3 live tests, ~1751 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Bank of Farmington (Farmington, IL).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_bankoffarming_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Bank of Farmington

`finance.usbank_bankoffarming_search.search` · `GET /search` · passed 3/3 live tests, ~1697 ms

Search all news and pages on the official website of Bank of Farmington (Farmington, IL) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"opening"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_bankoffarming_search.search",
  "inputs": {
    "search": "opening",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.bankoffarmington.com.

