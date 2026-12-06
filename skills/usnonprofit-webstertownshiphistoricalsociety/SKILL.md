# Webster Township Historical Society

The official website of Webster Township Historical Society: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://webstertownshiphistoricalsociety.org
- **API:** https://webstertownshiphistoricalsociety.org/wp-json/wp/v2
- **robots.txt:** 7 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Webster Township Historical Society

`social.usnonprofit_webstert_news.search` · `GET /posts` · passed 3/3 live tests, ~2182 ms

Latest news, announcements and notices published on the official website of Webster Township Historical Society, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_webstert_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Webster Township Historical Society

`social.usnonprofit_webstert_pages.search` · `GET /pages` · passed 3/3 live tests, ~2202 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Webster Township Historical Society.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_webstert_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Webster Township Historical Society

`social.usnonprofit_webstert_search.search` · `GET /search` · passed 3/3 live tests, ~2062 ms

Search all news and pages on the official website of Webster Township Historical Society and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"postings"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_webstert_search.search",
  "inputs": {
    "search": "postings",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://webstertownshiphistoricalsociety.org.

