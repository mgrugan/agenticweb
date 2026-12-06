# Terra Foundation for American Art

The official website of Terra Foundation for American Art: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.terraamericanart.org
- **API:** https://www.terraamericanart.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Terra Foundation for American Art

`social.usnonprofit_terraame_news.search` · `GET /posts` · passed 3/3 live tests, ~1589 ms

Latest news, announcements and notices published on the official website of Terra Foundation for American Art, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_terraame_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Terra Foundation for American Art

`social.usnonprofit_terraame_pages.search` · `GET /pages` · passed 3/3 live tests, ~711 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Terra Foundation for American Art.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_terraame_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Terra Foundation for American Art

`social.usnonprofit_terraame_search.search` · `GET /search` · passed 3/3 live tests, ~1840 ms

Search all news and pages on the official website of Terra Foundation for American Art and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"inspiration"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_terraame_search.search",
  "inputs": {
    "search": "inspiration",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.terraamericanart.org.

