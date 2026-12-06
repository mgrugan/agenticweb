# Sprouts Farmers Market

The official website of Sprouts Farmers Market: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://www.sprouts.com
- **API:** https://www.sprouts.com/wp-json/wp/v2
- **robots.txt:** 4 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Sprouts Farmers Market

`business.uscompany_sprouts_news.search` · `GET /posts` · passed 3/3 live tests, ~1008 ms

Latest news, announcements and notices published on the official website of Sprouts Farmers Market, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.uscompany_sprouts_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Sprouts Farmers Market

`business.uscompany_sprouts_pages.search` · `GET /pages` · passed 3/3 live tests, ~443 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Sprouts Farmers Market.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.uscompany_sprouts_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Sprouts Farmers Market

`business.uscompany_sprouts_search.search` · `GET /search` · passed 3/3 live tests, ~496 ms

Search all news and pages on the official website of Sprouts Farmers Market and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"sourcing"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.uscompany_sprouts_search.search",
  "inputs": {
    "search": "sourcing",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.sprouts.com.

