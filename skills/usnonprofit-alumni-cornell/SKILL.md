# Cornell Alumni Association

The official website of Cornell Alumni Association: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://alumni.cornell.edu
- **API:** https://alumni.cornell.edu/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Cornell Alumni Association

`social.usnonprofit_alumni_c_news.search` · `GET /posts` · passed 3/3 live tests, ~910 ms

Latest news, announcements and notices published on the official website of Cornell Alumni Association, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_alumni_c_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Cornell Alumni Association

`social.usnonprofit_alumni_c_pages.search` · `GET /pages` · passed 3/3 live tests, ~834 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Cornell Alumni Association.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_alumni_c_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Cornell Alumni Association

`social.usnonprofit_alumni_c_search.search` · `GET /search` · passed 3/3 live tests, ~657 ms

Search all news and pages on the official website of Cornell Alumni Association and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"contributions"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_alumni_c_search.search",
  "inputs": {
    "search": "contributions",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://alumni.cornell.edu.
Publishes llms.txt.

