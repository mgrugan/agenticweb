# National Lime Association

The official website of National Lime Association: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.lime.org
- **API:** https://www.lime.org/wp-json/wp/v2
- **robots.txt:** 15 rules apply, crawl delay 120s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from National Lime Association

`social.usnonprofit_lime_news.search` · `GET /posts` · passed 3/3 live tests, ~1180 ms

Latest news, announcements and notices published on the official website of National Lime Association, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_lime_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of National Lime Association

`social.usnonprofit_lime_pages.search` · `GET /pages` · passed 3/3 live tests, ~1740 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of National Lime Association.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_lime_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of National Lime Association

`social.usnonprofit_lime_search.search` · `GET /search` · passed 3/3 live tests, ~2860 ms

Search all news and pages on the official website of National Lime Association and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"welcome"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_lime_search.search",
  "inputs": {
    "search": "welcome",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.lime.org.

