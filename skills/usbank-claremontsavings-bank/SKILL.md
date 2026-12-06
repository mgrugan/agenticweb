# Claremont Savings Bank

The official website of Claremont Savings Bank (Claremont, NH): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.claremontsavings.bank
- **API:** https://www.claremontsavings.bank/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Claremont Savings Bank

`finance.usbank_claremontsavi_news.search` · `GET /posts` · passed 3/3 live tests, ~803 ms

Latest news, announcements and notices published on the official website of Claremont Savings Bank (Claremont, NH), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_claremontsavi_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Claremont Savings Bank

`finance.usbank_claremontsavi_pages.search` · `GET /pages` · passed 3/3 live tests, ~1700 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Claremont Savings Bank (Claremont, NH).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_claremontsavi_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Claremont Savings Bank

`finance.usbank_claremontsavi_search.search` · `GET /search` · passed 3/3 live tests, ~420 ms

Search all news and pages on the official website of Claremont Savings Bank (Claremont, NH) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"prestigious"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_claremontsavi_search.search",
  "inputs": {
    "search": "prestigious",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.claremontsavings.bank.

