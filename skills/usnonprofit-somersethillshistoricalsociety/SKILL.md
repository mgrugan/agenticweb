# The Historical Society of the Somerset Hills

The official website of The Historical Society of the Somerset Hills: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://somersethillshistoricalsociety.org
- **API:** https://somersethillshistoricalsociety.org/wp-json/wp/v2
- **robots.txt:** 13 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Historical Society of the Somerset Hills

`social.usnonprofit_somerset_news.search` · `GET /posts` · passed 3/3 live tests, ~1215 ms

Latest news, announcements and notices published on the official website of The Historical Society of the Somerset Hills, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_somerset_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Historical Society of the Somerset …

`social.usnonprofit_somerset_pages.search` · `GET /pages` · passed 3/3 live tests, ~1242 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Historical Society of the Somerset Hills.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_somerset_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Historical Society of the So…

`social.usnonprofit_somerset_search.search` · `GET /search` · passed 3/3 live tests, ~2239 ms

Search all news and pages on the official website of The Historical Society of the Somerset Hills and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"recalled"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_somerset_search.search",
  "inputs": {
    "search": "recalled",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://somersethillshistoricalsociety.org.

