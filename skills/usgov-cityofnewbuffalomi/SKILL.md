# City of New Buffalo

The official website of City of New Buffalo (New Buffalo, MI): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://cityofnewbuffalomi.gov
- **API:** https://cityofnewbuffalomi.gov/wp-json/wp/v2
- **robots.txt:** 10 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from City of New Buffalo

`government.usgov_cityofnewbuffa_news.search` · `GET /posts` · passed 3/3 live tests, ~1108 ms

Latest news, announcements and notices published on the official website of City of New Buffalo (New Buffalo, MI), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_cityofnewbuffa_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of City of New Buffalo

`government.usgov_cityofnewbuffa_pages.search` · `GET /pages` · passed 3/3 live tests, ~1571 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of City of New Buffalo (New Buffalo, MI).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_cityofnewbuffa_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://cityofnewbuffalomi.gov.

## Not used

- `/search`: failed live test: not JSON

