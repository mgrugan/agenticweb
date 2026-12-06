# Asombro Institute For Science Education

The official website of Asombro Institute For Science Education (Las Cruces, NM): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.asombro.org
- **API:** https://www.asombro.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Asombro Institute For Science Education

`places.usmuseum_asombro_news.search` · `GET /posts` · passed 3/3 live tests, ~2882 ms

Latest news, announcements and notices published on the official website of Asombro Institute For Science Education (Las Cruces, NM), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_asombro_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Asombro Institute For Science Education

`places.usmuseum_asombro_pages.search` · `GET /pages` · passed 3/3 live tests, ~2183 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Asombro Institute For Science Education (Las Cruces, NM).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_asombro_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Asombro Institute For Science Ed…

`places.usmuseum_asombro_search.search` · `GET /search` · passed 3/3 live tests, ~1122 ms

Search all news and pages on the official website of Asombro Institute For Science Education (Las Cruces, NM) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"asombro"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_asombro_search.search",
  "inputs": {
    "search": "asombro",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.asombro.org.

