# Colorado Department of Health Care Policy & Financing

The official website of Colorado Department of Health Care Policy & Financing (Denver, CO): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://healthfirstcolorado.gov
- **API:** https://healthfirstcolorado.gov/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 5s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Colorado Department of Health Care Policy …

`government.usgov_healthfirstcol_news.search` · `GET /posts` · passed 3/3 live tests, ~4034 ms

Latest news, announcements and notices published on the official website of Colorado Department of Health Care Policy & Financing (Denver, CO), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_healthfirstcol_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Colorado Department of Health Care Poli…

`government.usgov_healthfirstcol_pages.search` · `GET /pages` · passed 3/3 live tests, ~4986 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Colorado Department of Health Care Policy & Financing (Denver, CO).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_healthfirstcol_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Colorado Department of Health Ca…

`government.usgov_healthfirstcol_search.search` · `GET /search` · passed 3/3 live tests, ~4817 ms

Search all news and pages on the official website of Colorado Department of Health Care Policy & Financing (Denver, CO) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"requirements"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_healthfirstcol_search.search",
  "inputs": {
    "search": "requirements",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://healthfirstcolorado.gov.

