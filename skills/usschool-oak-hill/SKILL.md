# Oak Hill Academy

The official website of Oak Hill Academy: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://oak-hill.net
- **API:** https://oak-hill.net/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Oak Hill Academy

`education.usschool_oak_hill_news.search` · `GET /posts` · passed 3/3 live tests, ~1705 ms

Latest news, announcements and notices published on the official website of Oak Hill Academy, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_oak_hill_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Oak Hill Academy

`education.usschool_oak_hill_pages.search` · `GET /pages` · passed 3/3 live tests, ~1798 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Oak Hill Academy.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_oak_hill_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Oak Hill Academy

`education.usschool_oak_hill_search.search` · `GET /search` · passed 3/3 live tests, ~1774 ms

Search all news and pages on the official website of Oak Hill Academy and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"boarding"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_oak_hill_search.search",
  "inputs": {
    "search": "boarding",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://oak-hill.net.
Publishes llms.txt.

