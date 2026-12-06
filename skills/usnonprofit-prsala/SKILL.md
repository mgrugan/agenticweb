# Public Relations Society of America, Los Angeles Chapter

The official website of Public Relations Society of America, Los Angeles Chapter: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.prsala.org
- **API:** https://www.prsala.org/wp-json/wp/v2
- **robots.txt:** 0 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Public Relations Society of America, Los A…

`social.usnonprofit_prsala_news.search` · `GET /posts` · passed 3/3 live tests, ~1121 ms

Latest news, announcements and notices published on the official website of Public Relations Society of America, Los Angeles Chapter, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_prsala_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Public Relations Society of America, Lo…

`social.usnonprofit_prsala_pages.search` · `GET /pages` · passed 3/3 live tests, ~1177 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Public Relations Society of America, Los Angeles Chapter.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_prsala_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Public Relations Society of Amer…

`social.usnonprofit_prsala_search.search` · `GET /search` · passed 3/3 live tests, ~1198 ms

Search all news and pages on the official website of Public Relations Society of America, Los Angeles Chapter and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"questioned"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_prsala_search.search",
  "inputs": {
    "search": "questioned",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.prsala.org.

