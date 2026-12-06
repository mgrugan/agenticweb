# Stillwater

The official website of Stillwater: latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://stillwatertownshipnj.com
- **API:** https://stillwatertownshipnj.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Stillwater

`government.uscity_stillwatertow_news.search` · `GET /posts` · passed 3/3 live tests, ~2007 ms

Latest news, announcements and notices published on the official website of Stillwater, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_stillwatertow_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Stillwater

`government.uscity_stillwatertow_pages.search` · `GET /pages` · passed 3/3 live tests, ~1114 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Stillwater.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_stillwatertow_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Stillwater

`government.uscity_stillwatertow_search.search` · `GET /search` · passed 3/3 live tests, ~1113 ms

Search all news and pages on the official website of Stillwater and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"shredding"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.uscity_stillwatertow_search.search",
  "inputs": {
    "search": "shredding",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://stillwatertownshipnj.com.

