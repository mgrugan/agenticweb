# Coquille Indian Tribe

The official website of Coquille Indian Tribe: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.coquilletribe.org
- **API:** https://www.coquilletribe.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Coquille Indian Tribe

`places.usmuseum_coquilletri_news.search` · `GET /posts` · passed 3/3 live tests, ~1121 ms

Latest news, announcements and notices published on the official website of Coquille Indian Tribe, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_coquilletri_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Coquille Indian Tribe

`places.usmuseum_coquilletri_pages.search` · `GET /pages` · passed 3/3 live tests, ~1058 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Coquille Indian Tribe.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_coquilletri_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Coquille Indian Tribe

`places.usmuseum_coquilletri_search.search` · `GET /search` · passed 3/3 live tests, ~1729 ms

Search all news and pages on the official website of Coquille Indian Tribe and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"opportunity"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_coquilletri_search.search",
  "inputs": {
    "search": "opportunity",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.coquilletribe.org.

