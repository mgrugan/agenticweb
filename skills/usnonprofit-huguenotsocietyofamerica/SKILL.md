# The Huguenot Society of America

The official website of The Huguenot Society of America: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.huguenotsocietyofamerica.org
- **API:** https://www.huguenotsocietyofamerica.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Huguenot Society of America

`social.usnonprofit_huguenot_news.search` · `GET /posts` · passed 3/3 live tests, ~1120 ms

Latest news, announcements and notices published on the official website of The Huguenot Society of America, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_huguenot_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Huguenot Society of America

`social.usnonprofit_huguenot_pages.search` · `GET /pages` · passed 3/3 live tests, ~1169 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Huguenot Society of America.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_huguenot_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Huguenot Society of America

`social.usnonprofit_huguenot_search.search` · `GET /search` · passed 3/3 live tests, ~422 ms

Search all news and pages on the official website of The Huguenot Society of America and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"huguenots"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_huguenot_search.search",
  "inputs": {
    "search": "huguenots",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.huguenotsocietyofamerica.org.

