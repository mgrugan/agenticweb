# World Evangelical Alliance

The official website of World Evangelical Alliance: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://worldea.org
- **API:** https://worldea.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from World Evangelical Alliance

`social.usnonprofit_worldea_news.search` · `GET /posts` · passed 3/3 live tests, ~1578 ms

Latest news, announcements and notices published on the official website of World Evangelical Alliance, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_worldea_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of World Evangelical Alliance

`social.usnonprofit_worldea_pages.search` · `GET /pages` · passed 3/3 live tests, ~939 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of World Evangelical Alliance.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_worldea_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of World Evangelical Alliance

`social.usnonprofit_worldea_search.search` · `GET /search` · passed 3/3 live tests, ~1390 ms

Search all news and pages on the official website of World Evangelical Alliance and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"disabilities"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_worldea_search.search",
  "inputs": {
    "search": "disabilities",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://worldea.org.
Publishes llms.txt.

