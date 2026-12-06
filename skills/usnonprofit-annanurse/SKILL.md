# American Nephrology Nurses Association

The official website of American Nephrology Nurses Association: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.annanurse.org
- **API:** https://www.annanurse.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from American Nephrology Nurses Association

`social.usnonprofit_annanurs_news.search` · `GET /posts` · passed 3/3 live tests, ~517 ms

Latest news, announcements and notices published on the official website of American Nephrology Nurses Association, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_annanurs_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of American Nephrology Nurses Association

`social.usnonprofit_annanurs_pages.search` · `GET /pages` · passed 3/3 live tests, ~515 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of American Nephrology Nurses Association.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_annanurs_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of American Nephrology Nurses Assoc…

`social.usnonprofit_annanurs_search.search` · `GET /search` · passed 3/3 live tests, ~780 ms

Search all news and pages on the official website of American Nephrology Nurses Association and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"november"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_annanurs_search.search",
  "inputs": {
    "search": "november",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.annanurse.org.

