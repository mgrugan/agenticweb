# Citizens Bank of Rogersville

The official website of Citizens Bank of Rogersville (Rogersville, MO): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.cbofr.com
- **API:** https://www.cbofr.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Citizens Bank of Rogersville

`finance.usbank_cbofr_news.search` · `GET /posts` · passed 3/3 live tests, ~2676 ms

Latest news, announcements and notices published on the official website of Citizens Bank of Rogersville (Rogersville, MO), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_cbofr_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Citizens Bank of Rogersville

`finance.usbank_cbofr_pages.search` · `GET /pages` · passed 3/3 live tests, ~2780 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Citizens Bank of Rogersville (Rogersville, MO).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_cbofr_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Citizens Bank of Rogersville

`finance.usbank_cbofr_search.search` · `GET /search` · passed 3/3 live tests, ~2111 ms

Search all news and pages on the official website of Citizens Bank of Rogersville (Rogersville, MO) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"phishing"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_cbofr_search.search",
  "inputs": {
    "search": "phishing",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.cbofr.com.
Publishes llms.txt.

