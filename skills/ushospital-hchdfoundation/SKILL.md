# Harris County Hospital District Foundation

The official website of Harris County Hospital District Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** health
- **Website:** https://hchdfoundation.org
- **API:** https://hchdfoundation.org/wp-json/wp/v2
- **robots.txt:** 24 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Harris County Hospital District Foundation

`health.ushospital_hchdfound_news.search` · `GET /posts` · passed 3/3 live tests, ~1213 ms

Latest news, announcements and notices published on the official website of Harris County Hospital District Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "health.ushospital_hchdfound_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Harris County Hospital District Foundation

`health.ushospital_hchdfound_pages.search` · `GET /pages` · passed 3/3 live tests, ~1559 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Harris County Hospital District Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "health.ushospital_hchdfound_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Harris County Hospital District …

`health.ushospital_hchdfound_search.search` · `GET /search` · passed 3/3 live tests, ~1550 ms

Search all news and pages on the official website of Harris County Hospital District Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"foundation"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "health.ushospital_hchdfound_search.search",
  "inputs": {
    "search": "foundation",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://hchdfoundation.org.

