# Cleburne County Historical Society Inc Term

The official website of Cleburne County Historical Society Inc Term (Heber Springs, AR): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://cleburnehistory.info
- **API:** https://cleburnehistory.info/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Cleburne County Historical Society Inc Term

`places.usmuseum_cleburnehis_news.search` · `GET /posts` · passed 3/3 live tests, ~3415 ms

Latest news, announcements and notices published on the official website of Cleburne County Historical Society Inc Term (Heber Springs, AR), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_cleburnehis_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Cleburne County Historical Socie…

`places.usmuseum_cleburnehis_search.search` · `GET /search` · passed 3/3 live tests, ~5351 ms

Search all news and pages on the official website of Cleburne County Historical Society Inc Term (Heber Springs, AR) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"update"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_cleburnehis_search.search",
  "inputs": {
    "search": "update",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://cleburnehistory.info.

## Not used

- `/pages`: failed live test: HTTP 500

