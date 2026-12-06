# Texas Wheat Producers Board and Association

The official website of Texas Wheat Producers Board and Association: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.texaswheat.org
- **API:** https://www.texaswheat.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Texas Wheat Producers Board and Association

`social.usnonprofit_texaswhe_news.search` · `GET /posts` · passed 3/3 live tests, ~1180 ms

Latest news, announcements and notices published on the official website of Texas Wheat Producers Board and Association, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_texaswhe_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Texas Wheat Producers Board and Associa…

`social.usnonprofit_texaswhe_pages.search` · `GET /pages` · passed 3/3 live tests, ~1064 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Texas Wheat Producers Board and Association.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_texaswhe_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Texas Wheat Producers Board and …

`social.usnonprofit_texaswhe_search.search` · `GET /search` · passed 3/3 live tests, ~605 ms

Search all news and pages on the official website of Texas Wheat Producers Board and Association and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"research"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_texaswhe_search.search",
  "inputs": {
    "search": "research",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.texaswheat.org.

