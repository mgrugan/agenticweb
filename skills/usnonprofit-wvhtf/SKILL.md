# West Virginia High Technology Consortium Foundation

The official website of West Virginia High Technology Consortium Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.wvhtf.org
- **API:** https://www.wvhtf.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from West Virginia High Technology Consortium F…

`social.usnonprofit_wvhtf_news.search` · `GET /posts` · passed 3/3 live tests, ~953 ms

Latest news, announcements and notices published on the official website of West Virginia High Technology Consortium Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_wvhtf_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of West Virginia High Technology Consortiu…

`social.usnonprofit_wvhtf_pages.search` · `GET /pages` · passed 3/3 live tests, ~1190 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of West Virginia High Technology Consortium Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_wvhtf_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of West Virginia High Technology Co…

`social.usnonprofit_wvhtf_search.search` · `GET /search` · passed 3/3 live tests, ~1172 ms

Search all news and pages on the official website of West Virginia High Technology Consortium Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"southern"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_wvhtf_search.search",
  "inputs": {
    "search": "southern",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.wvhtf.org.

