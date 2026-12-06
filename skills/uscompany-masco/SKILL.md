# Masco

The official website of Masco: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://masco.com
- **API:** https://masco.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Masco

`business.uscompany_masco_news.search` · `GET /posts` · passed 3/3 live tests, ~399 ms

Latest news, announcements and notices published on the official website of Masco, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.uscompany_masco_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Masco

`business.uscompany_masco_pages.search` · `GET /pages` · passed 3/3 live tests, ~2055 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Masco.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.uscompany_masco_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Masco

`business.uscompany_masco_search.search` · `GET /search` · passed 3/3 live tests, ~3416 ms

Search all news and pages on the official website of Masco and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"difference"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.uscompany_masco_search.search",
  "inputs": {
    "search": "difference",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://masco.com.

