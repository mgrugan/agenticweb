# Dakota Community Bank & Trust, National Association

The official website of Dakota Community Bank & Trust, National Association (Hebron, ND): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.dakotacommunitybank.com
- **API:** https://www.dakotacommunitybank.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Dakota Community Bank & Trust, National As…

`finance.usbank_dakotacommuni_news.search` · `GET /posts` · passed 3/3 live tests, ~1577 ms

Latest news, announcements and notices published on the official website of Dakota Community Bank & Trust, National Association (Hebron, ND), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_dakotacommuni_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Dakota Community Bank & Trust, National…

`finance.usbank_dakotacommuni_pages.search` · `GET /pages` · passed 3/3 live tests, ~1823 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Dakota Community Bank & Trust, National Association (Hebron, ND).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_dakotacommuni_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Dakota Community Bank & Trust, N…

`finance.usbank_dakotacommuni_search.search` · `GET /search` · passed 3/3 live tests, ~2465 ms

Search all news and pages on the official website of Dakota Community Bank & Trust, National Association (Hebron, ND) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"online"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_dakotacommuni_search.search",
  "inputs": {
    "search": "online",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.dakotacommunitybank.com.
Publishes llms.txt.

