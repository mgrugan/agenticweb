# Little Egg Harbor Township

The official website of Little Egg Harbor Township: latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.leht.com
- **API:** https://www.leht.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply, crawl delay 30s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Little Egg Harbor Township

`government.uscity_leht_news.search` · `GET /posts` · passed 3/3 live tests, ~3105 ms

Latest news, announcements and notices published on the official website of Little Egg Harbor Township, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_leht_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Little Egg Harbor Township

`government.uscity_leht_pages.search` · `GET /pages` · passed 3/3 live tests, ~3326 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Little Egg Harbor Township.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_leht_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Little Egg Harbor Township

`government.uscity_leht_search.search` · `GET /search` · passed 3/3 live tests, ~2566 ms

Search all news and pages on the official website of Little Egg Harbor Township and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"services"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.uscity_leht_search.search",
  "inputs": {
    "search": "services",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.leht.com.

