# Blue Grass Airport

The official website of Blue Grass Airport: latest news and announcements, information pages and site-wide search.

- **Category:** travel
- **Website:** https://www.bluegrassairport.com
- **API:** https://www.bluegrassairport.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Blue Grass Airport

`travel.ustransport_bluegras_news.search` · `GET /posts` · passed 3/3 live tests, ~1815 ms

Latest news, announcements and notices published on the official website of Blue Grass Airport, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "travel.ustransport_bluegras_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Blue Grass Airport

`travel.ustransport_bluegras_pages.search` · `GET /pages` · passed 3/3 live tests, ~1844 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Blue Grass Airport.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "travel.ustransport_bluegras_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Blue Grass Airport

`travel.ustransport_bluegras_search.search` · `GET /search` · passed 3/3 live tests, ~1497 ms

Search all news and pages on the official website of Blue Grass Airport and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"additional"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "travel.ustransport_bluegras_search.search",
  "inputs": {
    "search": "additional",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.bluegrassairport.com.

