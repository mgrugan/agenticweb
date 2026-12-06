# Museum Store Association

The official website of Museum Store Association: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.museumstoreassociation.org
- **API:** https://www.museumstoreassociation.org/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Museum Store Association

`social.usnonprofit_museumst_news.search` · `GET /posts` · passed 3/3 live tests, ~1667 ms

Latest news, announcements and notices published on the official website of Museum Store Association, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_museumst_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Museum Store Association

`social.usnonprofit_museumst_pages.search` · `GET /pages` · passed 3/3 live tests, ~1598 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Museum Store Association.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_museumst_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Museum Store Association

`social.usnonprofit_museumst_search.search` · `GET /search` · passed 3/3 live tests, ~1863 ms

Search all news and pages on the official website of Museum Store Association and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"museum"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_museumst_search.search",
  "inputs": {
    "search": "museum",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.museumstoreassociation.org.

