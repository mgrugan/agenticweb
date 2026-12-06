# Deep River Historical Society

The official website of Deep River Historical Society (Deep River, CT): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.deepriverhistoricalsociety.org
- **API:** https://www.deepriverhistoricalsociety.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Deep River Historical Society

`places.usmuseum_deepriverhi_news.search` · `GET /posts` · passed 3/3 live tests, ~151 ms

Latest news, announcements and notices published on the official website of Deep River Historical Society (Deep River, CT), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_deepriverhi_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Deep River Historical Society

`places.usmuseum_deepriverhi_pages.search` · `GET /pages` · passed 3/3 live tests, ~524 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Deep River Historical Society (Deep River, CT).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_deepriverhi_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Deep River Historical Society

`places.usmuseum_deepriverhi_search.search` · `GET /search` · passed 3/3 live tests, ~211 ms

Search all news and pages on the official website of Deep River Historical Society (Deep River, CT) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"spiritualism"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_deepriverhi_search.search",
  "inputs": {
    "search": "spiritualism",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.deepriverhistoricalsociety.org.

