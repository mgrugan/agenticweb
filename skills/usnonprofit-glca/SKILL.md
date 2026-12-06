# Great Lakes Colleges Association

The official website of Great Lakes Colleges Association: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.glca.org
- **API:** https://www.glca.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Great Lakes Colleges Association

`social.usnonprofit_glca_news.search` · `GET /posts` · passed 3/3 live tests, ~1738 ms

Latest news, announcements and notices published on the official website of Great Lakes Colleges Association, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_glca_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Great Lakes Colleges Association

`social.usnonprofit_glca_pages.search` · `GET /pages` · passed 3/3 live tests, ~2189 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Great Lakes Colleges Association.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_glca_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Great Lakes Colleges Association

`social.usnonprofit_glca_search.search` · `GET /search` · passed 3/3 live tests, ~1261 ms

Search all news and pages on the official website of Great Lakes Colleges Association and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"empowering"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_glca_search.search",
  "inputs": {
    "search": "empowering",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.glca.org.

