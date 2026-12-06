# New Jersey Economic Development Authority

The official website of New Jersey Economic Development Authority (Trenton, NJ): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://greenbanknj.gov
- **API:** https://greenbanknj.gov/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from New Jersey Economic Development Authority

`government.usgov_greenbanknj_news.search` · `GET /posts` · passed 3/3 live tests, ~3991 ms

Latest news, announcements and notices published on the official website of New Jersey Economic Development Authority (Trenton, NJ), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_greenbanknj_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of New Jersey Economic Development Authority

`government.usgov_greenbanknj_pages.search` · `GET /pages` · passed 3/3 live tests, ~3655 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of New Jersey Economic Development Authority (Trenton, NJ).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_greenbanknj_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of New Jersey Economic Development …

`government.usgov_greenbanknj_search.search` · `GET /search` · passed 3/3 live tests, ~5107 ms

Search all news and pages on the official website of New Jersey Economic Development Authority (Trenton, NJ) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"announces"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_greenbanknj_search.search",
  "inputs": {
    "search": "announces",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://greenbanknj.gov.

