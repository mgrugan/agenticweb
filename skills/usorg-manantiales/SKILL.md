# Fundacion Manantiales

The official website of Fundacion Manantiales: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://manantiales.org
- **API:** https://manantiales.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Fundacion Manantiales

`business.usorg_manantiales_news.search` · `GET /posts` · passed 3/3 live tests, ~265 ms

Latest news, announcements and notices published on the official website of Fundacion Manantiales, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_manantiales_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Fundacion Manantiales

`business.usorg_manantiales_pages.search` · `GET /pages` · passed 3/3 live tests, ~656 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Fundacion Manantiales.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_manantiales_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Fundacion Manantiales

`business.usorg_manantiales_search.search` · `GET /search` · passed 3/3 live tests, ~1484 ms

Search all news and pages on the official website of Fundacion Manantiales and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"adolescentes"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_manantiales_search.search",
  "inputs": {
    "search": "adolescentes",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://manantiales.org.

