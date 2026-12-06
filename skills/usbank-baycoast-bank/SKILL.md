# BayCoast Bank

The official website of BayCoast Bank (Swansea, MA): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://baycoast.bank
- **API:** https://baycoast.bank/wp-json/wp/v2
- **robots.txt:** 4 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from BayCoast Bank

`finance.usbank_baycoast_bank_news.search` · `GET /posts` · passed 3/3 live tests, ~4044 ms

Latest news, announcements and notices published on the official website of BayCoast Bank (Swansea, MA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_baycoast_bank_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of BayCoast Bank

`finance.usbank_baycoast_bank_pages.search` · `GET /pages` · passed 3/3 live tests, ~4589 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of BayCoast Bank (Swansea, MA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_baycoast_bank_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of BayCoast Bank

`finance.usbank_baycoast_bank_search.search` · `GET /search` · passed 3/3 live tests, ~4423 ms

Search all news and pages on the official website of BayCoast Bank (Swansea, MA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"massachusetts"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_baycoast_bank_search.search",
  "inputs": {
    "search": "massachusetts",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://baycoast.bank.
Publishes llms.txt.

