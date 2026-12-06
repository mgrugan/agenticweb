# BankPacific, Ltd

The official website of BankPacific, Ltd (Hagatna, GU): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.bankpacific.com
- **API:** https://www.bankpacific.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from BankPacific, Ltd

`finance.usbank_bankpacific_news.search` · `GET /posts` · passed 3/3 live tests, ~3078 ms

Latest news, announcements and notices published on the official website of BankPacific, Ltd (Hagatna, GU), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_bankpacific_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of BankPacific, Ltd

`finance.usbank_bankpacific_pages.search` · `GET /pages` · passed 3/3 live tests, ~2090 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of BankPacific, Ltd (Hagatna, GU).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_bankpacific_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of BankPacific, Ltd

`finance.usbank_bankpacific_search.search` · `GET /search` · passed 3/3 live tests, ~1273 ms

Search all news and pages on the official website of BankPacific, Ltd (Hagatna, GU) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_bankpacific_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.bankpacific.com.

