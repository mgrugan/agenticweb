# King Cove

The official website of King Cove: latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.cityofkingcove.com
- **API:** https://www.cityofkingcove.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from King Cove

`government.uscity_cityofkingcov_news.search` · `GET /posts` · passed 3/3 live tests, ~973 ms

Latest news, announcements and notices published on the official website of King Cove, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_cityofkingcov_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of King Cove

`government.uscity_cityofkingcov_pages.search` · `GET /pages` · passed 3/3 live tests, ~1799 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of King Cove.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_cityofkingcov_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of King Cove

`government.uscity_cityofkingcov_search.search` · `GET /search` · passed 3/3 live tests, ~1702 ms

Search all news and pages on the official website of King Cove and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"department"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.uscity_cityofkingcov_search.search",
  "inputs": {
    "search": "department",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.cityofkingcove.com.

