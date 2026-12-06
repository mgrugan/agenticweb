# Commercial Bank of California

The official website of Commercial Bank of California (Irvine, CA): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.cbcal.com
- **API:** https://www.cbcal.com/wp-json/wp/v2
- **robots.txt:** 6 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Commercial Bank of California

`finance.usbank_cbcal_news.search` · `GET /posts` · passed 3/3 live tests, ~2474 ms

Latest news, announcements and notices published on the official website of Commercial Bank of California (Irvine, CA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_cbcal_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Commercial Bank of California

`finance.usbank_cbcal_pages.search` · `GET /pages` · passed 3/3 live tests, ~1985 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Commercial Bank of California (Irvine, CA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_cbcal_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Commercial Bank of California

`finance.usbank_cbcal_search.search` · `GET /search` · passed 3/3 live tests, ~3657 ms

Search all news and pages on the official website of Commercial Bank of California (Irvine, CA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"growth"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_cbcal_search.search",
  "inputs": {
    "search": "growth",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.cbcal.com.

