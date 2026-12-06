# Henry County Historical Society Museum

The official website of Henry County Historical Society Museum: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.henrycountymuseum.org
- **API:** https://www.henrycountymuseum.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Henry County Historical Society Museum

`social.usnonprofit_henrycou_news.search` · `GET /posts` · passed 3/3 live tests, ~932 ms

Latest news, announcements and notices published on the official website of Henry County Historical Society Museum, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_henrycou_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Henry County Historical Society Museum

`social.usnonprofit_henrycou_pages.search` · `GET /pages` · passed 3/3 live tests, ~1140 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Henry County Historical Society Museum.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_henrycou_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Henry County Historical Society …

`social.usnonprofit_henrycou_search.search` · `GET /search` · passed 3/3 live tests, ~1549 ms

Search all news and pages on the official website of Henry County Historical Society Museum and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"castle"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_henrycou_search.search",
  "inputs": {
    "search": "castle",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.henrycountymuseum.org.

