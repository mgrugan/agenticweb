# North Central Educational Service District

The official website of North Central Educational Service District: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://www.ncesd.org
- **API:** https://www.ncesd.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from North Central Educational Service District

`business.usorg_ncesd_news.search` · `GET /posts` · passed 3/3 live tests, ~1270 ms

Latest news, announcements and notices published on the official website of North Central Educational Service District, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_ncesd_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of North Central Educational Service District

`business.usorg_ncesd_pages.search` · `GET /pages` · passed 3/3 live tests, ~1330 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of North Central Educational Service District.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_ncesd_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of North Central Educational Servic…

`business.usorg_ncesd_search.search` · `GET /search` · passed 3/3 live tests, ~552 ms

Search all news and pages on the official website of North Central Educational Service District and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"breakthrough"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_ncesd_search.search",
  "inputs": {
    "search": "breakthrough",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ncesd.org.

