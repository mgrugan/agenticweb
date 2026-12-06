# Academia Puertorriqueña de la Historia

The official website of Academia Puertorriqueña de la Historia: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://academiaprhistoria.org
- **API:** https://academiaprhistoria.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Academia Puertorriqueña de la Historia

`education.usschool_academiaprh_news.search` · `GET /posts` · passed 3/3 live tests, ~1003 ms

Latest news, announcements and notices published on the official website of Academia Puertorriqueña de la Historia, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_academiaprh_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Academia Puertorriqueña de la Historia

`education.usschool_academiaprh_pages.search` · `GET /pages` · passed 3/3 live tests, ~1079 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Academia Puertorriqueña de la Historia.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_academiaprh_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Academia Puertorriqueña de la Hi…

`education.usschool_academiaprh_search.search` · `GET /search` · passed 3/3 live tests, ~1045 ms

Search all news and pages on the official website of Academia Puertorriqueña de la Historia and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"luctuosa"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_academiaprh_search.search",
  "inputs": {
    "search": "luctuosa",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://academiaprhistoria.org.

