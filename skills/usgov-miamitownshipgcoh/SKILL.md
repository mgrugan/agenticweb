# Miami Township of Greene County

The official website of Miami Township of Greene County (Yellow Springs, OH): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://miamitownshipgcoh.gov
- **API:** https://miamitownshipgcoh.gov/wp-json/wp/v2
- **robots.txt:** 0 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Miami Township of Greene County

`government.usgov_miamitownshipg_news.search` · `GET /posts` · passed 3/3 live tests, ~6225 ms

Latest news, announcements and notices published on the official website of Miami Township of Greene County (Yellow Springs, OH), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_miamitownshipg_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Miami Township of Greene County

`government.usgov_miamitownshipg_pages.search` · `GET /pages` · passed 3/3 live tests, ~1745 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Miami Township of Greene County (Yellow Springs, OH).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_miamitownshipg_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Miami Township of Greene County

`government.usgov_miamitownshipg_search.search` · `GET /search` · passed 3/3 live tests, ~2164 ms

Search all news and pages on the official website of Miami Township of Greene County (Yellow Springs, OH) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"november"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_miamitownshipg_search.search",
  "inputs": {
    "search": "november",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://miamitownshipgcoh.gov.

