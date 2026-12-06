# Spero Financial Credit Union

The official website of Spero Financial Credit Union (Greenville, SC): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.spero.financial
- **API:** https://www.spero.financial/wp-json/wp/v2
- **robots.txt:** 5 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Spero Financial Credit Union

`finance.uscu_spero_financial_news.search` · `GET /posts` · passed 3/3 live tests, ~1570 ms

Latest news, announcements and notices published on the official website of Spero Financial Credit Union (Greenville, SC), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_spero_financial_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Spero Financial Credit Union

`finance.uscu_spero_financial_pages.search` · `GET /pages` · passed 3/3 live tests, ~1199 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Spero Financial Credit Union (Greenville, SC).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_spero_financial_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Spero Financial Credit Union

`finance.uscu_spero_financial_search.search` · `GET /search` · passed 3/3 live tests, ~1535 ms

Search all news and pages on the official website of Spero Financial Credit Union (Greenville, SC) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"december"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.uscu_spero_financial_search.search",
  "inputs": {
    "search": "december",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.spero.financial.
Publishes llms.txt.

