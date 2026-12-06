# Potter Children's Home & Family Ministries

The official website of Potter Children's Home & Family Ministries: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://potterministries.org
- **API:** https://potterministries.org/wp-json/wp/v2
- **robots.txt:** 7 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Potter Children's Home & Family Ministries

`social.usnonprofit_pottermi_news.search` · `GET /posts` · passed 3/3 live tests, ~1105 ms

Latest news, announcements and notices published on the official website of Potter Children's Home & Family Ministries, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_pottermi_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Potter Children's Home & Family Ministries

`social.usnonprofit_pottermi_pages.search` · `GET /pages` · passed 3/3 live tests, ~1365 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Potter Children's Home & Family Ministries.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_pottermi_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Potter Children's Home & Family …

`social.usnonprofit_pottermi_search.search` · `GET /search` · passed 3/3 live tests, ~1511 ms

Search all news and pages on the official website of Potter Children's Home & Family Ministries and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"heartfelt"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_pottermi_search.search",
  "inputs": {
    "search": "heartfelt",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://potterministries.org.

