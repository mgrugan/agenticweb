# Greater Washington Association of Physicians of Indian Heritage

The official website of Greater Washington Association of Physicians of Indian Heritage: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.gwapi.org
- **API:** https://www.gwapi.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Greater Washington Association of Physicia…

`social.usnonprofit_gwapi_news.search` · `GET /posts` · passed 3/3 live tests, ~3424 ms

Latest news, announcements and notices published on the official website of Greater Washington Association of Physicians of Indian Heritage, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_gwapi_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Greater Washington Association of Physi…

`social.usnonprofit_gwapi_pages.search` · `GET /pages` · passed 3/3 live tests, ~3236 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Greater Washington Association of Physicians of Indian Heritage.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_gwapi_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Greater Washington Association o…

`social.usnonprofit_gwapi_search.search` · `GET /search` · passed 3/3 live tests, ~3334 ms

Search all news and pages on the official website of Greater Washington Association of Physicians of Indian Heritage and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"newsletter"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_gwapi_search.search",
  "inputs": {
    "search": "newsletter",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.gwapi.org.

