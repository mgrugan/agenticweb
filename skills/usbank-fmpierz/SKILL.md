# Farmers and Merchants State Bank of Pierz

The official website of Farmers and Merchants State Bank of Pierz (Pierz, MN): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://fmpierz.com
- **API:** https://fmpierz.com/wp-json/wp/v2
- **robots.txt:** 4 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Farmers and Merchants State Bank of Pierz

`finance.usbank_fmpierz_news.search` · `GET /posts` · passed 3/3 live tests, ~1703 ms

Latest news, announcements and notices published on the official website of Farmers and Merchants State Bank of Pierz (Pierz, MN), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_fmpierz_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Farmers and Merchants State Bank of Pierz

`finance.usbank_fmpierz_pages.search` · `GET /pages` · passed 3/3 live tests, ~669 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Farmers and Merchants State Bank of Pierz (Pierz, MN).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_fmpierz_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Farmers and Merchants State Bank…

`finance.usbank_fmpierz_search.search` · `GET /search` · passed 3/3 live tests, ~1632 ms

Search all news and pages on the official website of Farmers and Merchants State Bank of Pierz (Pierz, MN) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"tradition"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_fmpierz_search.search",
  "inputs": {
    "search": "tradition",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://fmpierz.com.

