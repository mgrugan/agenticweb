# Ohio Corn and Wheat Growers Association

The official website of Ohio Corn and Wheat Growers Association: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.ohiocornandwheat.org
- **API:** https://www.ohiocornandwheat.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Ohio Corn and Wheat Growers Association

`social.usnonprofit_ohiocorn_news.search` · `GET /posts` · passed 3/3 live tests, ~1241 ms

Latest news, announcements and notices published on the official website of Ohio Corn and Wheat Growers Association, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ohiocorn_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Ohio Corn and Wheat Growers Association

`social.usnonprofit_ohiocorn_pages.search` · `GET /pages` · passed 3/3 live tests, ~1796 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Ohio Corn and Wheat Growers Association.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ohiocorn_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Ohio Corn and Wheat Growers Asso…

`social.usnonprofit_ohiocorn_search.search` · `GET /search` · passed 3/3 live tests, ~1466 ms

Search all news and pages on the official website of Ohio Corn and Wheat Growers Association and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"planting"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_ohiocorn_search.search",
  "inputs": {
    "search": "planting",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ohiocornandwheat.org.
Publishes llms.txt.

