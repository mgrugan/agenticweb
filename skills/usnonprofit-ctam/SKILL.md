# Cable and Telecommunications Association for Marketing

The official website of Cable and Telecommunications Association for Marketing: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.ctam.com
- **API:** https://www.ctam.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Cable and Telecommunications Association f…

`social.usnonprofit_ctam_news.search` · `GET /posts` · passed 3/3 live tests, ~1060 ms

Latest news, announcements and notices published on the official website of Cable and Telecommunications Association for Marketing, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ctam_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Cable and Telecommunications Associatio…

`social.usnonprofit_ctam_pages.search` · `GET /pages` · passed 3/3 live tests, ~457 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Cable and Telecommunications Association for Marketing.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ctam_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Cable and Telecommunications Ass…

`social.usnonprofit_ctam_search.search` · `GET /search` · passed 3/3 live tests, ~611 ms

Search all news and pages on the official website of Cable and Telecommunications Association for Marketing and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"highlights"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_ctam_search.search",
  "inputs": {
    "search": "highlights",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ctam.com.

