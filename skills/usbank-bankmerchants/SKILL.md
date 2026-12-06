# Merchants Bank of Indiana

The official website of Merchants Bank of Indiana (Carmel, IN): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.bankmerchants.com
- **API:** https://www.bankmerchants.com/wp-json/wp/v2
- **robots.txt:** 22 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Merchants Bank of Indiana

`finance.usbank_bankmerchants_news.search` · `GET /posts` · passed 3/3 live tests, ~2638 ms

Latest news, announcements and notices published on the official website of Merchants Bank of Indiana (Carmel, IN), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_bankmerchants_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Merchants Bank of Indiana

`finance.usbank_bankmerchants_pages.search` · `GET /pages` · passed 3/3 live tests, ~2723 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Merchants Bank of Indiana (Carmel, IN).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_bankmerchants_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Merchants Bank of Indiana

`finance.usbank_bankmerchants_search.search` · `GET /search` · passed 3/3 live tests, ~1948 ms

Search all news and pages on the official website of Merchants Bank of Indiana (Carmel, IN) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"lending"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_bankmerchants_search.search",
  "inputs": {
    "search": "lending",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.bankmerchants.com.
Publishes llms.txt.

