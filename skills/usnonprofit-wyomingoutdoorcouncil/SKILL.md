# Wyoming Outdoor Council

The official website of Wyoming Outdoor Council: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.wyomingoutdoorcouncil.org
- **API:** https://www.wyomingoutdoorcouncil.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Wyoming Outdoor Council

`social.usnonprofit_wyomingo_news.search` · `GET /posts` · passed 3/3 live tests, ~1237 ms

Latest news, announcements and notices published on the official website of Wyoming Outdoor Council, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_wyomingo_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Wyoming Outdoor Council

`social.usnonprofit_wyomingo_pages.search` · `GET /pages` · passed 3/3 live tests, ~2564 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Wyoming Outdoor Council.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_wyomingo_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Wyoming Outdoor Council

`social.usnonprofit_wyomingo_search.search` · `GET /search` · passed 3/3 live tests, ~1932 ms

Search all news and pages on the official website of Wyoming Outdoor Council and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"symbol"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_wyomingo_search.search",
  "inputs": {
    "search": "symbol",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.wyomingoutdoorcouncil.org.

