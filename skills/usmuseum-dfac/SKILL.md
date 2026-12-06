# Dunedin Fine Arts And Cultural Center

The official website of Dunedin Fine Arts And Cultural Center: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.dfac.org
- **API:** https://www.dfac.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Dunedin Fine Arts And Cultural Center

`places.usmuseum_dfac_news.search` · `GET /posts` · passed 3/3 live tests, ~2440 ms

Latest news, announcements and notices published on the official website of Dunedin Fine Arts And Cultural Center, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_dfac_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Dunedin Fine Arts And Cultural Center

`places.usmuseum_dfac_pages.search` · `GET /pages` · passed 3/3 live tests, ~1688 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Dunedin Fine Arts And Cultural Center.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_dfac_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Dunedin Fine Arts And Cultural C…

`places.usmuseum_dfac_search.search` · `GET /search` · passed 3/3 live tests, ~3577 ms

Search all news and pages on the official website of Dunedin Fine Arts And Cultural Center and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"community"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_dfac_search.search",
  "inputs": {
    "search": "community",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.dfac.org.

