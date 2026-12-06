# Metropolitan Community Church of Washington, D.C.

The official website of Metropolitan Community Church of Washington, D.C.: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.mccdc.com
- **API:** https://www.mccdc.com/wp-json/wp/v2
- **robots.txt:** 6 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Metropolitan Community Church of Washingto…

`social.usnonprofit_mccdc_news.search` · `GET /posts` · passed 3/3 live tests, ~570 ms

Latest news, announcements and notices published on the official website of Metropolitan Community Church of Washington, D.C., newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_mccdc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Metropolitan Community Church of Washin…

`social.usnonprofit_mccdc_pages.search` · `GET /pages` · passed 3/3 live tests, ~830 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Metropolitan Community Church of Washington, D.C..

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_mccdc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Metropolitan Community Church of…

`social.usnonprofit_mccdc_search.search` · `GET /search` · passed 3/3 live tests, ~736 ms

Search all news and pages on the official website of Metropolitan Community Church of Washington, D.C. and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"somewhere"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_mccdc_search.search",
  "inputs": {
    "search": "somewhere",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.mccdc.com.

