# Chinese American Museum Of Northern California

The official website of Chinese American Museum Of Northern California (Marysville, CA): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.chineseamericanmuseum.com
- **API:** https://www.chineseamericanmuseum.com/wp-json/wp/v2
- **robots.txt:** 8 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Chinese American Museum Of Northern Califo…

`places.usmuseum_chineseamer_news.search` · `GET /posts` · passed 3/3 live tests, ~2766 ms

Latest news, announcements and notices published on the official website of Chinese American Museum Of Northern California (Marysville, CA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_chineseamer_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Chinese American Museum Of Northern Cal…

`places.usmuseum_chineseamer_pages.search` · `GET /pages` · passed 3/3 live tests, ~6422 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Chinese American Museum Of Northern California (Marysville, CA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_chineseamer_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Chinese American Museum Of North…

`places.usmuseum_chineseamer_search.search` · `GET /search` · passed 3/3 live tests, ~5722 ms

Search all news and pages on the official website of Chinese American Museum Of Northern California (Marysville, CA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"museum"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_chineseamer_search.search",
  "inputs": {
    "search": "museum",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.chineseamericanmuseum.com.

