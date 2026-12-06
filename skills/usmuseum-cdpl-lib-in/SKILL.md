# Carnegie Museum Of Montgomery County

The official website of Carnegie Museum Of Montgomery County (Crawfordsville, IN): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.cdpl.lib.in.us
- **API:** https://www.cdpl.lib.in.us/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Carnegie Museum Of Montgomery County

`places.usmuseum_cdpl_lib_in_news.search` · `GET /posts` · passed 3/3 live tests, ~4097 ms

Latest news, announcements and notices published on the official website of Carnegie Museum Of Montgomery County (Crawfordsville, IN), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_cdpl_lib_in_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Carnegie Museum Of Montgomery County

`places.usmuseum_cdpl_lib_in_pages.search` · `GET /pages` · passed 3/3 live tests, ~4104 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Carnegie Museum Of Montgomery County (Crawfordsville, IN).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_cdpl_lib_in_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Carnegie Museum Of Montgomery Co…

`places.usmuseum_cdpl_lib_in_search.search` · `GET /search` · passed 3/3 live tests, ~3866 ms

Search all news and pages on the official website of Carnegie Museum Of Montgomery County (Crawfordsville, IN) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"american"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_cdpl_lib_in_search.search",
  "inputs": {
    "search": "american",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.cdpl.lib.in.us.

