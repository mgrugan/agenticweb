# Gold Coast-Hamburg Historic District Association

The official website of Gold Coast-Hamburg Historic District Association: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.davenportgoldcoast.org
- **API:** https://www.davenportgoldcoast.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Gold Coast-Hamburg Historic District Assoc…

`places.usmuseum_davenportgo_news.search` · `GET /posts` · passed 3/3 live tests, ~3813 ms

Latest news, announcements and notices published on the official website of Gold Coast-Hamburg Historic District Association, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_davenportgo_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Gold Coast-Hamburg Historic District As…

`places.usmuseum_davenportgo_pages.search` · `GET /pages` · passed 3/3 live tests, ~834 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Gold Coast-Hamburg Historic District Association.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_davenportgo_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Gold Coast-Hamburg Historic Dist…

`places.usmuseum_davenportgo_search.search` · `GET /search` · passed 3/3 live tests, ~4533 ms

Search all news and pages on the official website of Gold Coast-Hamburg Historic District Association and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"where"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_davenportgo_search.search",
  "inputs": {
    "search": "where",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.davenportgoldcoast.org.

