# Fairchild Tropical Botanic Garden

The official website of Fairchild Tropical Botanic Garden (Miami, FL): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.fairchildgarden.org
- **API:** https://www.fairchildgarden.org/wp-json/wp/v2
- **robots.txt:** 5 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Fairchild Tropical Botanic Garden

`places.usmuseum_fairchildga_news.search` · `GET /posts` · passed 3/3 live tests, ~907 ms

Latest news, announcements and notices published on the official website of Fairchild Tropical Botanic Garden (Miami, FL), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_fairchildga_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Fairchild Tropical Botanic Garden

`places.usmuseum_fairchildga_pages.search` · `GET /pages` · passed 3/3 live tests, ~1217 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Fairchild Tropical Botanic Garden (Miami, FL).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_fairchildga_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Fairchild Tropical Botanic Garden

`places.usmuseum_fairchildga_search.search` · `GET /search` · passed 3/3 live tests, ~1164 ms

Search all news and pages on the official website of Fairchild Tropical Botanic Garden (Miami, FL) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"florida"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_fairchildga_search.search",
  "inputs": {
    "search": "florida",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.fairchildgarden.org.
Publishes llms.txt.

