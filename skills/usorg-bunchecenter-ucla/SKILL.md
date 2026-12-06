# UCLA Ralph J. Bunche Center for African American Studies

The official website of UCLA Ralph J. Bunche Center for African American Studies: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://www.bunchecenter.ucla.edu
- **API:** https://www.bunchecenter.ucla.edu/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from UCLA Ralph J. Bunche Center for African Am…

`business.usorg_bunchecenter_u_news.search` · `GET /posts` · passed 3/3 live tests, ~1981 ms

Latest news, announcements and notices published on the official website of UCLA Ralph J. Bunche Center for African American Studies, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_bunchecenter_u_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of UCLA Ralph J. Bunche Center for African…

`business.usorg_bunchecenter_u_pages.search` · `GET /pages` · passed 3/3 live tests, ~791 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of UCLA Ralph J. Bunche Center for African American Studies.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_bunchecenter_u_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of UCLA Ralph J. Bunche Center for …

`business.usorg_bunchecenter_u_search.search` · `GET /search` · passed 3/3 live tests, ~2124 ms

Search all news and pages on the official website of UCLA Ralph J. Bunche Center for African American Studies and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"footsteps"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_bunchecenter_u_search.search",
  "inputs": {
    "search": "footsteps",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.bunchecenter.ucla.edu.

