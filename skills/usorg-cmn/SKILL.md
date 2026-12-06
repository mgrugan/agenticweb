# Children's Miracle Network Hospitals

The official website of Children's Miracle Network Hospitals: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://cmn.org
- **API:** https://cmn.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Children's Miracle Network Hospitals

`business.usorg_cmn_news.search` · `GET /posts` · passed 3/3 live tests, ~388 ms

Latest news, announcements and notices published on the official website of Children's Miracle Network Hospitals, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_cmn_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Children's Miracle Network Hospitals

`business.usorg_cmn_pages.search` · `GET /pages` · passed 3/3 live tests, ~679 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Children's Miracle Network Hospitals.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_cmn_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Children's Miracle Network Hospi…

`business.usorg_cmn_search.search` · `GET /search` · passed 3/3 live tests, ~560 ms

Search all news and pages on the official website of Children's Miracle Network Hospitals and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"audience"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_cmn_search.search",
  "inputs": {
    "search": "audience",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://cmn.org.
Publishes llms.txt.

