# Greek Museum

The official website of Greek Museum: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://easthamptonhistory.org
- **API:** https://easthamptonhistory.org/wp-json/wp/v2
- **robots.txt:** 7 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Greek Museum

`places.usmuseum_easthampton_news.search` · `GET /posts` · passed 3/3 live tests, ~3428 ms

Latest news, announcements and notices published on the official website of Greek Museum, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_easthampton_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Greek Museum

`places.usmuseum_easthampton_pages.search` · `GET /pages` · passed 3/3 live tests, ~1057 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Greek Museum.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_easthampton_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Greek Museum

`places.usmuseum_easthampton_search.search` · `GET /search` · passed 3/3 live tests, ~1184 ms

Search all news and pages on the official website of Greek Museum and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"successful"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_easthampton_search.search",
  "inputs": {
    "search": "successful",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://easthamptonhistory.org.

