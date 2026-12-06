# Historical Society Of Federal Way

The official website of Historical Society Of Federal Way (Federal Way, WA): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://federalwayhistory.org
- **API:** https://federalwayhistory.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Historical Society Of Federal Way

`places.usmuseum_federalwayh_news.search` · `GET /posts` · passed 3/3 live tests, ~818 ms

Latest news, announcements and notices published on the official website of Historical Society Of Federal Way (Federal Way, WA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_federalwayh_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Historical Society Of Federal Way

`places.usmuseum_federalwayh_pages.search` · `GET /pages` · passed 3/3 live tests, ~792 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Historical Society Of Federal Way (Federal Way, WA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_federalwayh_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Historical Society Of Federal Way

`places.usmuseum_federalwayh_search.search` · `GET /search` · passed 3/3 live tests, ~1485 ms

Search all news and pages on the official website of Historical Society Of Federal Way (Federal Way, WA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"ferrell"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_federalwayh_search.search",
  "inputs": {
    "search": "ferrell",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://federalwayhistory.org.
Publishes llms.txt.

