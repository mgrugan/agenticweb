# Mighty Earth

The official website of Mighty Earth: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://mightyearth.org
- **API:** https://mightyearth.org/wp-json/wp/v2
- **robots.txt:** 5 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Mighty Earth

`social.usnonprofit_mightyea_news.search` · `GET /posts` · passed 3/3 live tests, ~4132 ms

Latest news, announcements and notices published on the official website of Mighty Earth, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_mightyea_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Mighty Earth

`social.usnonprofit_mightyea_pages.search` · `GET /pages` · passed 3/3 live tests, ~4743 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Mighty Earth.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_mightyea_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Mighty Earth

`social.usnonprofit_mightyea_search.search` · `GET /search` · passed 3/3 live tests, ~1839 ms

Search all news and pages on the official website of Mighty Earth and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"stewardship"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_mightyea_search.search",
  "inputs": {
    "search": "stewardship",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://mightyearth.org.

