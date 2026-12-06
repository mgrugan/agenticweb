# Central Florida Zoo & Botanical Gardens

The official website of Central Florida Zoo & Botanical Gardens (Sanford, FL): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.centralfloridazoo.org
- **API:** https://www.centralfloridazoo.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Central Florida Zoo & Botanical Gardens

`places.usmuseum_centralflor_news.search` · `GET /posts` · passed 3/3 live tests, ~4652 ms

Latest news, announcements and notices published on the official website of Central Florida Zoo & Botanical Gardens (Sanford, FL), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_centralflor_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Central Florida Zoo & Botanical Gardens

`places.usmuseum_centralflor_pages.search` · `GET /pages` · passed 3/3 live tests, ~6292 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Central Florida Zoo & Botanical Gardens (Sanford, FL).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_centralflor_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Central Florida Zoo & Botanical …

`places.usmuseum_centralflor_search.search` · `GET /search` · passed 3/3 live tests, ~3052 ms

Search all news and pages on the official website of Central Florida Zoo & Botanical Gardens (Sanford, FL) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"holidays"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_centralflor_search.search",
  "inputs": {
    "search": "holidays",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.centralfloridazoo.org.

