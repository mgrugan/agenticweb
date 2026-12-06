# Friends of the James River Park

The official website of Friends of the James River Park: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.jamesriverpark.org
- **API:** https://www.jamesriverpark.org/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Friends of the James River Park

`social.usnonprofit_jamesriv_news.search` · `GET /posts` · passed 3/3 live tests, ~1898 ms

Latest news, announcements and notices published on the official website of Friends of the James River Park, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_jamesriv_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Friends of the James River Park

`social.usnonprofit_jamesriv_pages.search` · `GET /pages` · passed 3/3 live tests, ~1035 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Friends of the James River Park.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_jamesriv_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Friends of the James River Park

`social.usnonprofit_jamesriv_search.search` · `GET /search` · passed 3/3 live tests, ~1718 ms

Search all news and pages on the official website of Friends of the James River Park and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"manchester"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_jamesriv_search.search",
  "inputs": {
    "search": "manchester",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.jamesriverpark.org.

