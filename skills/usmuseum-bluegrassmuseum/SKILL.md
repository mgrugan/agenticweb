# International Bluegrass Music Museum

The official website of International Bluegrass Music Museum: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://bluegrassmuseum.org
- **API:** https://bluegrassmuseum.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from International Bluegrass Music Museum

`places.usmuseum_bluegrassmu_news.search` · `GET /posts` · passed 3/3 live tests, ~5466 ms

Latest news, announcements and notices published on the official website of International Bluegrass Music Museum, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_bluegrassmu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of International Bluegrass Music Museum

`places.usmuseum_bluegrassmu_pages.search` · `GET /pages` · passed 3/3 live tests, ~4651 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of International Bluegrass Music Museum.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_bluegrassmu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of International Bluegrass Music Mu…

`places.usmuseum_bluegrassmu_search.search` · `GET /search` · passed 3/3 live tests, ~2314 ms

Search all news and pages on the official website of International Bluegrass Music Museum and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"homecoming"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_bluegrassmu_search.search",
  "inputs": {
    "search": "homecoming",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://bluegrassmuseum.org.

