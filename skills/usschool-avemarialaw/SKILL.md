# Ave Maria School of Law

The official website of Ave Maria School of Law: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.avemarialaw.edu
- **API:** https://www.avemarialaw.edu/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Ave Maria School of Law

`education.usschool_avemarialaw_news.search` · `GET /posts` · passed 3/3 live tests, ~2284 ms

Latest news, announcements and notices published on the official website of Ave Maria School of Law, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_avemarialaw_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Ave Maria School of Law

`education.usschool_avemarialaw_pages.search` · `GET /pages` · passed 3/3 live tests, ~3125 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Ave Maria School of Law.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_avemarialaw_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Ave Maria School of Law

`education.usschool_avemarialaw_search.search` · `GET /search` · passed 3/3 live tests, ~3022 ms

Search all news and pages on the official website of Ave Maria School of Law and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"engineering"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_avemarialaw_search.search",
  "inputs": {
    "search": "engineering",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.avemarialaw.edu.

