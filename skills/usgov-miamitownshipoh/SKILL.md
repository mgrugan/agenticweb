# Miami Township Administration

The official website of Miami Township Administration (Milford, OH): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.miamitownshipoh.gov
- **API:** https://www.miamitownshipoh.gov/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Miami Township Administration

`government.usgov_miamitownshipo_news.search` · `GET /posts` · passed 3/3 live tests, ~3760 ms

Latest news, announcements and notices published on the official website of Miami Township Administration (Milford, OH), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_miamitownshipo_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Miami Township Administration

`government.usgov_miamitownshipo_pages.search` · `GET /pages` · passed 3/3 live tests, ~4208 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Miami Township Administration (Milford, OH).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_miamitownshipo_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Miami Township Administration

`government.usgov_miamitownshipo_search.search` · `GET /search` · passed 3/3 live tests, ~7316 ms

Search all news and pages on the official website of Miami Township Administration (Milford, OH) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"volunteers"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_miamitownshipo_search.search",
  "inputs": {
    "search": "volunteers",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.miamitownshipoh.gov.

