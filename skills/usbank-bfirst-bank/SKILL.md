# First State Bank of Middlebury

The official website of First State Bank of Middlebury (Middlebury, IN): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://bfirst.bank
- **API:** https://bfirst.bank/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from First State Bank of Middlebury

`finance.usbank_bfirst_bank_news.search` · `GET /posts` · passed 3/3 live tests, ~3299 ms

Latest news, announcements and notices published on the official website of First State Bank of Middlebury (Middlebury, IN), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_bfirst_bank_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of First State Bank of Middlebury

`finance.usbank_bfirst_bank_pages.search` · `GET /pages` · passed 3/3 live tests, ~467 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of First State Bank of Middlebury (Middlebury, IN).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_bfirst_bank_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of First State Bank of Middlebury

`finance.usbank_bfirst_bank_search.search` · `GET /search` · passed 3/3 live tests, ~881 ms

Search all news and pages on the official website of First State Bank of Middlebury (Middlebury, IN) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"fairgrounds"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_bfirst_bank_search.search",
  "inputs": {
    "search": "fairgrounds",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://bfirst.bank.

