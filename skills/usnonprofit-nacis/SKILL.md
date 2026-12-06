# North American Cartographic Information Society

The official website of North American Cartographic Information Society: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.nacis.org
- **API:** https://www.nacis.org/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 30s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from North American Cartographic Information So…

`social.usnonprofit_nacis_news.search` · `GET /posts` · passed 3/3 live tests, ~3087 ms

Latest news, announcements and notices published on the official website of North American Cartographic Information Society, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_nacis_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of North American Cartographic Information…

`social.usnonprofit_nacis_pages.search` · `GET /pages` · passed 3/3 live tests, ~2946 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of North American Cartographic Information Society.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_nacis_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of North American Cartographic Info…

`social.usnonprofit_nacis_search.search` · `GET /search` · passed 3/3 live tests, ~4113 ms

Search all news and pages on the official website of North American Cartographic Information Society and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"november"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_nacis_search.search",
  "inputs": {
    "search": "november",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.nacis.org.

