# Marlin

The official website of Marlin: latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://marlintx.net
- **API:** https://marlintx.net/wp-json/wp/v2
- **robots.txt:** 10 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Marlin

`government.uscity_marlintx_news.search` · `GET /posts` · passed 3/3 live tests, ~1340 ms

Latest news, announcements and notices published on the official website of Marlin, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_marlintx_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Marlin

`government.uscity_marlintx_pages.search` · `GET /pages` · passed 3/3 live tests, ~1133 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Marlin.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_marlintx_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://marlintx.net.

## Not used

- `/search`: failed live test: not JSON

