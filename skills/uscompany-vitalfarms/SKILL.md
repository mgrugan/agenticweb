# Vital Farms

The official website of Vital Farms: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://vitalfarms.com
- **API:** https://vitalfarms.com/wp-json/wp/v2
- **robots.txt:** 4 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Vital Farms

`business.uscompany_vitalfarms_news.search` · `GET /posts` · passed 3/3 live tests, ~750 ms

Latest news, announcements and notices published on the official website of Vital Farms, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.uscompany_vitalfarms_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Vital Farms

`business.uscompany_vitalfarms_pages.search` · `GET /pages` · passed 3/3 live tests, ~499 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Vital Farms.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.uscompany_vitalfarms_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Vital Farms

`business.uscompany_vitalfarms_search.search` · `GET /search` · passed 3/3 live tests, ~358 ms

Search all news and pages on the official website of Vital Farms and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"origami"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.uscompany_vitalfarms_search.search",
  "inputs": {
    "search": "origami",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://vitalfarms.com.

