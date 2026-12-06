# Rainbow Village

The official website of Rainbow Village: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.rainbowvillage.org
- **API:** https://www.rainbowvillage.org/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Rainbow Village

`social.usnonprofit_rainbowv_news.search` · `GET /posts` · passed 3/3 live tests, ~3124 ms

Latest news, announcements and notices published on the official website of Rainbow Village, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_rainbowv_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Rainbow Village

`social.usnonprofit_rainbowv_pages.search` · `GET /pages` · passed 3/3 live tests, ~1898 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Rainbow Village.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_rainbowv_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Rainbow Village

`social.usnonprofit_rainbowv_search.search` · `GET /search` · passed 3/3 live tests, ~1513 ms

Search all news and pages on the official website of Rainbow Village and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"rainbow"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_rainbowv_search.search",
  "inputs": {
    "search": "rainbow",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.rainbowvillage.org.

