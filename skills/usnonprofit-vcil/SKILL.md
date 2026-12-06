# Vermont Center for Independent Living

The official website of Vermont Center for Independent Living: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.vcil.org
- **API:** https://www.vcil.org/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Vermont Center for Independent Living

`social.usnonprofit_vcil_news.search` · `GET /posts` · passed 3/3 live tests, ~2822 ms

Latest news, announcements and notices published on the official website of Vermont Center for Independent Living, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_vcil_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Vermont Center for Independent Living

`social.usnonprofit_vcil_pages.search` · `GET /pages` · passed 3/3 live tests, ~2609 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Vermont Center for Independent Living.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_vcil_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Vermont Center for Independent L…

`social.usnonprofit_vcil_search.search` · `GET /search` · passed 3/3 live tests, ~2524 ms

Search all news and pages on the official website of Vermont Center for Independent Living and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"season"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_vcil_search.search",
  "inputs": {
    "search": "season",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.vcil.org.

