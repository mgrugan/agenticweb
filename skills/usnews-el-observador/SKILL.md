# El Observador

The official website of El Observador: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://el-observador.com
- **API:** https://el-observador.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from El Observador

`media.usnews_el_observador_news.search` · `GET /posts` · passed 3/3 live tests, ~1405 ms

Latest news, announcements and notices published on the official website of El Observador, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_el_observador_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of El Observador

`media.usnews_el_observador_pages.search` · `GET /pages` · passed 3/3 live tests, ~731 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of El Observador.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_el_observador_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of El Observador

`media.usnews_el_observador_search.search` · `GET /search` · passed 3/3 live tests, ~1015 ms

Search all news and pages on the official website of El Observador and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"funcionando"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_el_observador_search.search",
  "inputs": {
    "search": "funcionando",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://el-observador.com.

