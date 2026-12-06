# WVNS-TV

The official website of WVNS-TV: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.wvnstv.com
- **API:** https://www.wvnstv.com/wp-json/wp/v2
- **robots.txt:** 13 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from WVNS-TV

`media.ustv_wvnstv_news.search` · `GET /posts` · passed 3/3 live tests, ~186 ms

Latest news, announcements and notices published on the official website of WVNS-TV, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.ustv_wvnstv_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of WVNS-TV

`media.ustv_wvnstv_pages.search` · `GET /pages` · passed 3/3 live tests, ~176 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of WVNS-TV.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.ustv_wvnstv_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of WVNS-TV

`media.ustv_wvnstv_search.search` · `GET /search` · passed 3/3 live tests, ~218 ms

Search all news and pages on the official website of WVNS-TV and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"policymakers"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.ustv_wvnstv_search.search",
  "inputs": {
    "search": "policymakers",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.wvnstv.com.

