# Arts Benicia

The official website of Arts Benicia (Benicia, CA): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://artsbenicia.org
- **API:** https://artsbenicia.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Arts Benicia

`places.usmuseum_artsbenicia_news.search` · `GET /posts` · passed 3/3 live tests, ~1598 ms

Latest news, announcements and notices published on the official website of Arts Benicia (Benicia, CA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_artsbenicia_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Arts Benicia

`places.usmuseum_artsbenicia_pages.search` · `GET /pages` · passed 3/3 live tests, ~4001 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Arts Benicia (Benicia, CA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_artsbenicia_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Arts Benicia

`places.usmuseum_artsbenicia_search.search` · `GET /search` · passed 3/3 live tests, ~1815 ms

Search all news and pages on the official website of Arts Benicia (Benicia, CA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"abstraction"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_artsbenicia_search.search",
  "inputs": {
    "search": "abstraction",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://artsbenicia.org.

