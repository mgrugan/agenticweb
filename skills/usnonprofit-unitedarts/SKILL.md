# United Arts Council of Raleigh and Wake County

The official website of United Arts Council of Raleigh and Wake County: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://unitedarts.org
- **API:** https://unitedarts.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find pages on the official website of United Arts Council of Raleigh and Wake…

`social.usnonprofit_unitedar_pages.search` · `GET /pages` · passed 3/3 live tests, ~3611 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of United Arts Council of Raleigh and Wake County.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_unitedar_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of United Arts Council of Raleigh a…

`social.usnonprofit_unitedar_search.search` · `GET /search` · passed 3/3 live tests, ~3233 ms

Search all news and pages on the official website of United Arts Council of Raleigh and Wake County and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"collaborative"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_unitedar_search.search",
  "inputs": {
    "search": "collaborative",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://unitedarts.org.

## Not used

- `/posts`: failed live test: HTTP 504

