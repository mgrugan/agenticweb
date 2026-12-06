# First National Bank of Oklahoma

The official website of First National Bank of Oklahoma (Oklahoma City, OK): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://fnbok.bank
- **API:** https://fnbok.bank/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from First National Bank of Oklahoma

`finance.usbank_fnbok_bank_news.search` · `GET /posts` · passed 3/3 live tests, ~1335 ms

Latest news, announcements and notices published on the official website of First National Bank of Oklahoma (Oklahoma City, OK), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_fnbok_bank_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of First National Bank of Oklahoma

`finance.usbank_fnbok_bank_pages.search` · `GET /pages` · passed 3/3 live tests, ~1090 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of First National Bank of Oklahoma (Oklahoma City, OK).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_fnbok_bank_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of First National Bank of Oklahoma

`finance.usbank_fnbok_bank_search.search` · `GET /search` · passed 3/3 live tests, ~2068 ms

Search all news and pages on the official website of First National Bank of Oklahoma (Oklahoma City, OK) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"processors"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_fnbok_bank_search.search",
  "inputs": {
    "search": "processors",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://fnbok.bank.

