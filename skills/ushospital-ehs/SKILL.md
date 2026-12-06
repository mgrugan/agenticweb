# St. John's Episcopal Hospital

The official website of St. John's Episcopal Hospital: latest news and announcements, information pages and site-wide search.

- **Category:** health
- **Website:** https://ehs.org
- **API:** https://ehs.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from St. John's Episcopal Hospital

`health.ushospital_ehs_news.search` · `GET /posts` · passed 3/3 live tests, ~90 ms

Latest news, announcements and notices published on the official website of St. John's Episcopal Hospital, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "health.ushospital_ehs_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of St. John's Episcopal Hospital

`health.ushospital_ehs_pages.search` · `GET /pages` · passed 3/3 live tests, ~96 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of St. John's Episcopal Hospital.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "health.ushospital_ehs_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of St. John's Episcopal Hospital

`health.ushospital_ehs_search.search` · `GET /search` · passed 3/3 live tests, ~486 ms

Search all news and pages on the official website of St. John's Episcopal Hospital and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"awareness"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "health.ushospital_ehs_search.search",
  "inputs": {
    "search": "awareness",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://ehs.org.

