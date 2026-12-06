# Taxpayers for Common Sense

The official website of Taxpayers for Common Sense: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.taxpayer.net
- **API:** https://www.taxpayer.net/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Taxpayers for Common Sense

`social.usnonprofit_taxpayer_news.search` · `GET /posts` · passed 3/3 live tests, ~1908 ms

Latest news, announcements and notices published on the official website of Taxpayers for Common Sense, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_taxpayer_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Taxpayers for Common Sense

`social.usnonprofit_taxpayer_pages.search` · `GET /pages` · passed 3/3 live tests, ~2020 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Taxpayers for Common Sense.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_taxpayer_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Taxpayers for Common Sense

`social.usnonprofit_taxpayer_search.search` · `GET /search` · passed 3/3 live tests, ~2068 ms

Search all news and pages on the official website of Taxpayers for Common Sense and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"wildfire"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_taxpayer_search.search",
  "inputs": {
    "search": "wildfire",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.taxpayer.net.
Publishes llms.txt.

