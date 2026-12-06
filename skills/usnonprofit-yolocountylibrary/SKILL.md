# Yolo County Library

The official website of Yolo County Library: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.yolocountylibrary.org
- **API:** https://www.yolocountylibrary.org/wp-json/wp/v2
- **robots.txt:** 93 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Yolo County Library

`social.usnonprofit_yolocoun_news.search` · `GET /posts` · passed 3/3 live tests, ~1823 ms

Latest news, announcements and notices published on the official website of Yolo County Library, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_yolocoun_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Yolo County Library

`social.usnonprofit_yolocoun_pages.search` · `GET /pages` · passed 3/3 live tests, ~1597 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Yolo County Library.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_yolocoun_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Yolo County Library

`social.usnonprofit_yolocoun_search.search` · `GET /search` · passed 3/3 live tests, ~1113 ms

Search all news and pages on the official website of Yolo County Library and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"recuerdos"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_yolocoun_search.search",
  "inputs": {
    "search": "recuerdos",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.yolocountylibrary.org.

