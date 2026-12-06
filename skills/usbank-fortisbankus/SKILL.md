# Fortis Bank

The official website of Fortis Bank (Denver, CO): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.fortisbankus.com
- **API:** https://www.fortisbankus.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Fortis Bank

`finance.usbank_fortisbankus_news.search` · `GET /posts` · passed 3/3 live tests, ~973 ms

Latest news, announcements and notices published on the official website of Fortis Bank (Denver, CO), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_fortisbankus_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Fortis Bank

`finance.usbank_fortisbankus_pages.search` · `GET /pages` · passed 3/3 live tests, ~2097 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Fortis Bank (Denver, CO).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_fortisbankus_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Fortis Bank

`finance.usbank_fortisbankus_search.search` · `GET /search` · passed 3/3 live tests, ~1366 ms

Search all news and pages on the official website of Fortis Bank (Denver, CO) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"appoints"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_fortisbankus_search.search",
  "inputs": {
    "search": "appoints",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.fortisbankus.com.

