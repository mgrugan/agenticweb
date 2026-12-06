# Klehm Arboretum & Botanic Garden

The official website of Klehm Arboretum & Botanic Garden (Rockford, IL): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://klehm.org
- **API:** https://klehm.org/wp-json/wp/v2
- **robots.txt:** 6 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Klehm Arboretum & Botanic Garden

`places.usmuseum_klehm_news.search` · `GET /posts` · passed 3/3 live tests, ~86 ms

Latest news, announcements and notices published on the official website of Klehm Arboretum & Botanic Garden (Rockford, IL), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_klehm_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Klehm Arboretum & Botanic Garden

`places.usmuseum_klehm_pages.search` · `GET /pages` · passed 3/3 live tests, ~755 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Klehm Arboretum & Botanic Garden (Rockford, IL).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_klehm_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Klehm Arboretum & Botanic Garden

`places.usmuseum_klehm_search.search` · `GET /search` · passed 3/3 live tests, ~71 ms

Search all news and pages on the official website of Klehm Arboretum & Botanic Garden (Rockford, IL) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"tranquility"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_klehm_search.search",
  "inputs": {
    "search": "tranquility",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://klehm.org.

