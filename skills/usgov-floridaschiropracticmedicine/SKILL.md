# Florida Department of Health

The official website of Florida Department of Health (Tallahassee, FL): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://floridaschiropracticmedicine.gov
- **API:** https://floridaschiropracticmedicine.gov/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Florida Department of Health

`government.usgov_floridaschirop_news.search` · `GET /posts` · passed 3/3 live tests, ~2851 ms

Latest news, announcements and notices published on the official website of Florida Department of Health (Tallahassee, FL), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_floridaschirop_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Florida Department of Health

`government.usgov_floridaschirop_pages.search` · `GET /pages` · passed 3/3 live tests, ~3251 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Florida Department of Health (Tallahassee, FL).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_floridaschirop_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Florida Department of Health

`government.usgov_floridaschirop_search.search` · `GET /search` · passed 3/3 live tests, ~4582 ms

Search all news and pages on the official website of Florida Department of Health (Tallahassee, FL) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"annual"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_floridaschirop_search.search",
  "inputs": {
    "search": "annual",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://floridaschiropracticmedicine.gov.

