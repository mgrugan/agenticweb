# Brooklyn Park

The official website of Brooklyn Park: latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.brooklynpark.org
- **API:** https://www.brooklynpark.org/wp-json/wp/v2
- **robots.txt:** 6 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Brooklyn Park

`government.uscity_brooklynpark_news.search` · `GET /posts` · passed 3/3 live tests, ~2680 ms

Latest news, announcements and notices published on the official website of Brooklyn Park, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_brooklynpark_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Brooklyn Park

`government.uscity_brooklynpark_pages.search` · `GET /pages` · passed 3/3 live tests, ~3109 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Brooklyn Park.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_brooklynpark_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Brooklyn Park

`government.uscity_brooklynpark_search.search` · `GET /search` · passed 3/3 live tests, ~3024 ms

Search all news and pages on the official website of Brooklyn Park and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"schedule"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.uscity_brooklynpark_search.search",
  "inputs": {
    "search": "schedule",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.brooklynpark.org.

