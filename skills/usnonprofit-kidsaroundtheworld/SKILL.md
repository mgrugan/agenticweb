# Kids Around the World

The official website of Kids Around the World: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://kidsaroundtheworld.com
- **API:** https://kidsaroundtheworld.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Kids Around the World

`social.usnonprofit_kidsarou_news.search` · `GET /posts` · passed 3/3 live tests, ~1860 ms

Latest news, announcements and notices published on the official website of Kids Around the World, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_kidsarou_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Kids Around the World

`social.usnonprofit_kidsarou_pages.search` · `GET /pages` · passed 3/3 live tests, ~3485 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Kids Around the World.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_kidsarou_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Kids Around the World

`social.usnonprofit_kidsarou_search.search` · `GET /search` · passed 3/3 live tests, ~1375 ms

Search all news and pages on the official website of Kids Around the World and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"kidstory"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_kidsarou_search.search",
  "inputs": {
    "search": "kidstory",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://kidsaroundtheworld.com.
Publishes llms.txt.

