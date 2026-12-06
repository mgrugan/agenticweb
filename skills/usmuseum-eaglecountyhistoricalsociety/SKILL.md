# Eagle County Historical Society & Museum

The official website of Eagle County Historical Society & Museum (Eagle, CO): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.eaglecountyhistoricalsociety.com
- **API:** https://www.eaglecountyhistoricalsociety.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Eagle County Historical Society & Museum

`places.usmuseum_eaglecounty_news.search` · `GET /posts` · passed 3/3 live tests, ~952 ms

Latest news, announcements and notices published on the official website of Eagle County Historical Society & Museum (Eagle, CO), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_eaglecounty_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Eagle County Historical Society & Museum

`places.usmuseum_eaglecounty_pages.search` · `GET /pages` · passed 3/3 live tests, ~1399 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Eagle County Historical Society & Museum (Eagle, CO).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_eaglecounty_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Eagle County Historical Society …

`places.usmuseum_eaglecounty_search.search` · `GET /search` · passed 3/3 live tests, ~1825 ms

Search all news and pages on the official website of Eagle County Historical Society & Museum (Eagle, CO) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"celebration"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_eaglecounty_search.search",
  "inputs": {
    "search": "celebration",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.eaglecountyhistoricalsociety.com.

