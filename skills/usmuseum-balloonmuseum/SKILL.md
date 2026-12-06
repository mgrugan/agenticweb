# Anderson Abruzzo International Balloon Museum

The official website of Anderson Abruzzo International Balloon Museum: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.balloonmuseum.com
- **API:** https://www.balloonmuseum.com/wp-json/wp/v2
- **robots.txt:** 10 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Anderson Abruzzo International Balloon Museum

`places.usmuseum_balloonmuse_news.search` · `GET /posts` · passed 3/3 live tests, ~2749 ms

Latest news, announcements and notices published on the official website of Anderson Abruzzo International Balloon Museum, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_balloonmuse_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Anderson Abruzzo International Balloon …

`places.usmuseum_balloonmuse_pages.search` · `GET /pages` · passed 3/3 live tests, ~2045 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Anderson Abruzzo International Balloon Museum.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_balloonmuse_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Anderson Abruzzo International B…

`places.usmuseum_balloonmuse_search.search` · `GET /search` · passed 3/3 live tests, ~4355 ms

Search all news and pages on the official website of Anderson Abruzzo International Balloon Museum and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"anniversary"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_balloonmuse_search.search",
  "inputs": {
    "search": "anniversary",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.balloonmuseum.com.

