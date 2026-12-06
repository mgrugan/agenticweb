# World Compassion Terry Law Ministries

The official website of World Compassion Terry Law Ministries: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://worldcompassion.tv
- **API:** https://worldcompassion.tv/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from World Compassion Terry Law Ministries

`social.usnonprofit_worldcom_news.search` · `GET /posts` · passed 3/3 live tests, ~1601 ms

Latest news, announcements and notices published on the official website of World Compassion Terry Law Ministries, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_worldcom_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of World Compassion Terry Law Ministries

`social.usnonprofit_worldcom_pages.search` · `GET /pages` · passed 3/3 live tests, ~3063 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of World Compassion Terry Law Ministries.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_worldcom_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of World Compassion Terry Law Minis…

`social.usnonprofit_worldcom_search.search` · `GET /search` · passed 3/3 live tests, ~3888 ms

Search all news and pages on the official website of World Compassion Terry Law Ministries and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"freedom"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_worldcom_search.search",
  "inputs": {
    "search": "freedom",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://worldcompassion.tv.

