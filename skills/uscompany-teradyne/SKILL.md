# Teradyne

The official website of Teradyne: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://teradyne.com
- **API:** https://teradyne.com/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Teradyne

`business.uscompany_teradyne_news.search` · `GET /posts` · passed 3/3 live tests, ~782 ms

Latest news, announcements and notices published on the official website of Teradyne, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.uscompany_teradyne_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Teradyne

`business.uscompany_teradyne_pages.search` · `GET /pages` · passed 3/3 live tests, ~443 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Teradyne.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.uscompany_teradyne_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Teradyne

`business.uscompany_teradyne_search.search` · `GET /search` · passed 3/3 live tests, ~497 ms

Search all news and pages on the official website of Teradyne and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"ultraflexplus"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.uscompany_teradyne_search.search",
  "inputs": {
    "search": "ultraflexplus",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://teradyne.com.

