# East Tennessee Veterans Memorial Association

The official website of East Tennessee Veterans Memorial Association (Knoxville, TN): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.etvma.org
- **API:** https://www.etvma.org/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 30s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from East Tennessee Veterans Memorial Association

`places.usmuseum_etvma_news.search` · `GET /posts` · passed 3/3 live tests, ~3077 ms

Latest news, announcements and notices published on the official website of East Tennessee Veterans Memorial Association (Knoxville, TN), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_etvma_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of East Tennessee Veterans Memorial Associ…

`places.usmuseum_etvma_pages.search` · `GET /pages` · passed 3/3 live tests, ~3357 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of East Tennessee Veterans Memorial Association (Knoxville, TN).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_etvma_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of East Tennessee Veterans Memorial…

`places.usmuseum_etvma_search.search` · `GET /search` · passed 3/3 live tests, ~358 ms

Search all news and pages on the official website of East Tennessee Veterans Memorial Association (Knoxville, TN) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"casualties"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_etvma_search.search",
  "inputs": {
    "search": "casualties",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.etvma.org.

