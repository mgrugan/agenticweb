# National Association of City Transportation Officials

The official website of National Association of City Transportation Officials: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.nacto.org
- **API:** https://www.nacto.org/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from National Association of City Transportatio…

`social.usnonprofit_nacto_news.search` · `GET /posts` · passed 3/3 live tests, ~1879 ms

Latest news, announcements and notices published on the official website of National Association of City Transportation Officials, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_nacto_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of National Association of City Transporta…

`social.usnonprofit_nacto_pages.search` · `GET /pages` · passed 3/3 live tests, ~1140 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of National Association of City Transportation Officials.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_nacto_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of National Association of City Tra…

`social.usnonprofit_nacto_search.search` · `GET /search` · passed 3/3 live tests, ~1011 ms

Search all news and pages on the official website of National Association of City Transportation Officials and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"francisco"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_nacto_search.search",
  "inputs": {
    "search": "francisco",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.nacto.org.

