# American Liver Foundation

The official website of American Liver Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://liverfoundation.org
- **API:** https://liverfoundation.org/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from American Liver Foundation

`social.usnonprofit_liverfou_news.search` · `GET /posts` · passed 3/3 live tests, ~1269 ms

Latest news, announcements and notices published on the official website of American Liver Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_liverfou_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of American Liver Foundation

`social.usnonprofit_liverfou_pages.search` · `GET /pages` · passed 3/3 live tests, ~1305 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of American Liver Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_liverfou_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of American Liver Foundation

`social.usnonprofit_liverfou_search.search` · `GET /search` · passed 3/3 live tests, ~1281 ms

Search all news and pages on the official website of American Liver Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"healthcare"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_liverfou_search.search",
  "inputs": {
    "search": "healthcare",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://liverfoundation.org.

