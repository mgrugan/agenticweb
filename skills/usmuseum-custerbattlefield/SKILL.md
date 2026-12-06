# Custer Battlefield Historical And Museum Association

The official website of Custer Battlefield Historical And Museum Association (Hardin, MT): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://custerbattlefield.org
- **API:** https://custerbattlefield.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Custer Battlefield Historical And Museum A…

`places.usmuseum_custerbattl_news.search` · `GET /posts` · passed 3/3 live tests, ~2385 ms

Latest news, announcements and notices published on the official website of Custer Battlefield Historical And Museum Association (Hardin, MT), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_custerbattl_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Custer Battlefield Historical And Museu…

`places.usmuseum_custerbattl_pages.search` · `GET /pages` · passed 3/3 live tests, ~1424 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Custer Battlefield Historical And Museum Association (Hardin, MT).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_custerbattl_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Custer Battlefield Historical An…

`places.usmuseum_custerbattl_search.search` · `GET /search` · passed 3/3 live tests, ~4216 ms

Search all news and pages on the official website of Custer Battlefield Historical And Museum Association (Hardin, MT) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"meeting"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_custerbattl_search.search",
  "inputs": {
    "search": "meeting",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://custerbattlefield.org.

