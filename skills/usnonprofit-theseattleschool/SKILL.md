# The Seattle School of Theology & Psychology

The official website of The Seattle School of Theology & Psychology: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://theseattleschool.edu
- **API:** https://theseattleschool.edu/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Seattle School of Theology & Psychology

`social.usnonprofit_theseatt_news.search` · `GET /posts` · passed 3/3 live tests, ~1074 ms

Latest news, announcements and notices published on the official website of The Seattle School of Theology & Psychology, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_theseatt_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Seattle School of Theology & Psycho…

`social.usnonprofit_theseatt_pages.search` · `GET /pages` · passed 3/3 live tests, ~755 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Seattle School of Theology & Psychology.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_theseatt_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Seattle School of Theology &…

`social.usnonprofit_theseatt_search.search` · `GET /search` · passed 3/3 live tests, ~936 ms

Search all news and pages on the official website of The Seattle School of Theology & Psychology and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"curriculum"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_theseatt_search.search",
  "inputs": {
    "search": "curriculum",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://theseattleschool.edu.

