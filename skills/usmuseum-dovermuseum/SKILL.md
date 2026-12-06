# Dover Historial Society

The official website of Dover Historial Society: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://dovermuseum.org
- **API:** https://dovermuseum.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Dover Historial Society

`places.usmuseum_dovermuseum_news.search` · `GET /posts` · passed 3/3 live tests, ~1397 ms

Latest news, announcements and notices published on the official website of Dover Historial Society, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_dovermuseum_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Dover Historial Society

`places.usmuseum_dovermuseum_pages.search` · `GET /pages` · passed 3/3 live tests, ~719 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Dover Historial Society.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_dovermuseum_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Dover Historial Society

`places.usmuseum_dovermuseum_search.search` · `GET /search` · passed 3/3 live tests, ~2719 ms

Search all news and pages on the official website of Dover Historial Society and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"dover"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_dovermuseum_search.search",
  "inputs": {
    "search": "dover",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://dovermuseum.org.

