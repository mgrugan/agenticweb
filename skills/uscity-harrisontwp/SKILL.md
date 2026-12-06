# Harrison Township

The official website of Harrison Township: latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://harrisontwp.us
- **API:** https://harrisontwp.us/wp-json/wp/v2
- **robots.txt:** 10 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Harrison Township

`government.uscity_harrisontwp_news.search` · `GET /posts` · passed 3/3 live tests, ~3350 ms

Latest news, announcements and notices published on the official website of Harrison Township, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_harrisontwp_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Harrison Township

`government.uscity_harrisontwp_pages.search` · `GET /pages` · passed 3/3 live tests, ~3701 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Harrison Township.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_harrisontwp_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Harrison Township

`government.uscity_harrisontwp_search.search` · `GET /search` · passed 3/3 live tests, ~3648 ms

Search all news and pages on the official website of Harrison Township and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hanukkah"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.uscity_harrisontwp_search.search",
  "inputs": {
    "search": "hanukkah",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://harrisontwp.us.

