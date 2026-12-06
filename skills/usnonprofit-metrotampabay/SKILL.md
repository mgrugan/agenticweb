# Metro Wellness and Community Centers

The official website of Metro Wellness and Community Centers: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.metrotampabay.org
- **API:** https://www.metrotampabay.org/wp-json/wp/v2
- **robots.txt:** 4 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Metro Wellness and Community Centers

`social.usnonprofit_metrotam_news.search` · `GET /posts` · passed 3/3 live tests, ~1701 ms

Latest news, announcements and notices published on the official website of Metro Wellness and Community Centers, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_metrotam_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Metro Wellness and Community Centers

`social.usnonprofit_metrotam_pages.search` · `GET /pages` · passed 3/3 live tests, ~1285 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Metro Wellness and Community Centers.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_metrotam_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Metro Wellness and Community Cen…

`social.usnonprofit_metrotam_search.search` · `GET /search` · passed 3/3 live tests, ~1589 ms

Search all news and pages on the official website of Metro Wellness and Community Centers and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"communities"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_metrotam_search.search",
  "inputs": {
    "search": "communities",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.metrotampabay.org.

