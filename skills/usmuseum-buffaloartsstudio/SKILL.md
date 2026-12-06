# Art Studio Of Western New York

The official website of Art Studio Of Western New York: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://buffaloartsstudio.org
- **API:** https://buffaloartsstudio.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Art Studio Of Western New York

`places.usmuseum_buffaloarts_news.search` · `GET /posts` · passed 3/3 live tests, ~5686 ms

Latest news, announcements and notices published on the official website of Art Studio Of Western New York, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_buffaloarts_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Art Studio Of Western New York

`places.usmuseum_buffaloarts_pages.search` · `GET /pages` · passed 3/3 live tests, ~5131 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Art Studio Of Western New York.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_buffaloarts_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Art Studio Of Western New York

`places.usmuseum_buffaloarts_search.search` · `GET /search` · passed 3/3 live tests, ~5194 ms

Search all news and pages on the official website of Art Studio Of Western New York and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"clock"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_buffaloarts_search.search",
  "inputs": {
    "search": "clock",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://buffaloartsstudio.org.

