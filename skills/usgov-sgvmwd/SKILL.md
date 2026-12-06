# San Gabriel Valley Municipal Water District

The official website of San Gabriel Valley Municipal Water District (Azusa, CA): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://sgvmwd.gov
- **API:** https://sgvmwd.gov/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from San Gabriel Valley Municipal Water District

`government.usgov_sgvmwd_news.search` · `GET /posts` · passed 3/3 live tests, ~3916 ms

Latest news, announcements and notices published on the official website of San Gabriel Valley Municipal Water District (Azusa, CA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_sgvmwd_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of San Gabriel Valley Municipal Water Dist…

`government.usgov_sgvmwd_pages.search` · `GET /pages` · passed 3/3 live tests, ~1469 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of San Gabriel Valley Municipal Water District (Azusa, CA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_sgvmwd_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of San Gabriel Valley Municipal Wat…

`government.usgov_sgvmwd_search.search` · `GET /search` · passed 3/3 live tests, ~3855 ms

Search all news and pages on the official website of San Gabriel Valley Municipal Water District (Azusa, CA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"efficiency"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_sgvmwd_search.search",
  "inputs": {
    "search": "efficiency",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://sgvmwd.gov.

