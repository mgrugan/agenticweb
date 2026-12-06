# Challenger Learning Center Imax

The official website of Challenger Learning Center Imax: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.challengertlh.com
- **API:** https://www.challengertlh.com/wp-json/wp/v2
- **robots.txt:** 56 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Challenger Learning Center Imax

`places.usmuseum_challengert_news.search` · `GET /posts` · passed 3/3 live tests, ~4503 ms

Latest news, announcements and notices published on the official website of Challenger Learning Center Imax, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_challengert_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Challenger Learning Center Imax

`places.usmuseum_challengert_pages.search` · `GET /pages` · passed 3/3 live tests, ~5707 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Challenger Learning Center Imax.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_challengert_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Challenger Learning Center Imax

`places.usmuseum_challengert_search.search` · `GET /search` · passed 3/3 live tests, ~1792 ms

Search all news and pages on the official website of Challenger Learning Center Imax and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"opportunities"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_challengert_search.search",
  "inputs": {
    "search": "opportunities",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.challengertlh.com.

