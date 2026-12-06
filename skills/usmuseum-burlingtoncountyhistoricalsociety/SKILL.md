# Children'S History Center Of The Burlington County Historical Society

The official website of Children'S History Center Of The Burlington County Historical Society (Burlington, NJ): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.burlingtoncountyhistoricalsociety.org
- **API:** https://www.burlingtoncountyhistoricalsociety.org/wp-json/wp/v2
- **robots.txt:** 19 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Children'S History Center Of The Burlingto…

`places.usmuseum_burlingtonc_news.search` · `GET /posts` · passed 3/3 live tests, ~1729 ms

Latest news, announcements and notices published on the official website of Children'S History Center Of The Burlington County Historical Society (Burlington, NJ), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_burlingtonc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Children'S History Center Of The Burlin…

`places.usmuseum_burlingtonc_pages.search` · `GET /pages` · passed 3/3 live tests, ~5942 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Children'S History Center Of The Burlington County Historical Society (Burlington, NJ).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_burlingtonc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Children'S History Center Of The…

`places.usmuseum_burlingtonc_search.search` · `GET /search` · passed 3/3 live tests, ~2353 ms

Search all news and pages on the official website of Children'S History Center Of The Burlington County Historical Society (Burlington, NJ) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"exciting"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_burlingtonc_search.search",
  "inputs": {
    "search": "exciting",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.burlingtoncountyhistoricalsociety.org.

