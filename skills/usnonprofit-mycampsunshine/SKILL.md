# Camp Sunshine

The official website of Camp Sunshine: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.mycampsunshine.com
- **API:** https://www.mycampsunshine.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Camp Sunshine

`social.usnonprofit_mycampsu_news.search` · `GET /posts` · passed 3/3 live tests, ~1076 ms

Latest news, announcements and notices published on the official website of Camp Sunshine, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_mycampsu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Camp Sunshine

`social.usnonprofit_mycampsu_pages.search` · `GET /pages` · passed 3/3 live tests, ~914 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Camp Sunshine.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_mycampsu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Camp Sunshine

`social.usnonprofit_mycampsu_search.search` · `GET /search` · passed 3/3 live tests, ~741 ms

Search all news and pages on the official website of Camp Sunshine and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"sunshine"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_mycampsu_search.search",
  "inputs": {
    "search": "sunshine",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.mycampsunshine.com.
Publishes llms.txt.

