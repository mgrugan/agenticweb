# Hiram House Camp

The official website of Hiram House Camp: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.hiramhousecamp.org
- **API:** https://www.hiramhousecamp.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Hiram House Camp

`social.usnonprofit_hiramhou_news.search` · `GET /posts` · passed 3/3 live tests, ~1489 ms

Latest news, announcements and notices published on the official website of Hiram House Camp, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_hiramhou_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Hiram House Camp

`social.usnonprofit_hiramhou_pages.search` · `GET /pages` · passed 3/3 live tests, ~749 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Hiram House Camp.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_hiramhou_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Hiram House Camp

`social.usnonprofit_hiramhou_search.search` · `GET /search` · passed 3/3 live tests, ~1173 ms

Search all news and pages on the official website of Hiram House Camp and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"reunion"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_hiramhou_search.search",
  "inputs": {
    "search": "reunion",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.hiramhousecamp.org.
Publishes llms.txt.

