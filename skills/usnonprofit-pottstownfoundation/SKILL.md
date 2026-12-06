# Pottstown Area Health and Wellness Foundation

The official website of Pottstown Area Health and Wellness Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.pottstownfoundation.org
- **API:** https://www.pottstownfoundation.org/wp-json/wp/v2
- **robots.txt:** 16 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Pottstown Area Health and Wellness Foundation

`social.usnonprofit_pottstow_news.search` · `GET /posts` · passed 3/3 live tests, ~1163 ms

Latest news, announcements and notices published on the official website of Pottstown Area Health and Wellness Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_pottstow_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Pottstown Area Health and Wellness Foun…

`social.usnonprofit_pottstow_pages.search` · `GET /pages` · passed 3/3 live tests, ~1860 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Pottstown Area Health and Wellness Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_pottstow_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Pottstown Area Health and Wellne…

`social.usnonprofit_pottstow_search.search` · `GET /search` · passed 3/3 live tests, ~1565 ms

Search all news and pages on the official website of Pottstown Area Health and Wellness Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"charitable"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_pottstow_search.search",
  "inputs": {
    "search": "charitable",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.pottstownfoundation.org.

