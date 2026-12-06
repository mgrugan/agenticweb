# University of California College of the Law, San Francisco

The official website of University of California College of the Law, San Francisco: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.uclawsf.edu
- **API:** https://www.uclawsf.edu/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from University of California College of the La…

`education.usschool_uclawsf_news.search` · `GET /posts` · passed 3/3 live tests, ~1075 ms

Latest news, announcements and notices published on the official website of University of California College of the Law, San Francisco, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_uclawsf_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of University of California College of the…

`education.usschool_uclawsf_pages.search` · `GET /pages` · passed 3/3 live tests, ~1208 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of University of California College of the Law, San Francisco.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_uclawsf_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of University of California College…

`education.usschool_uclawsf_search.search` · `GET /search` · passed 3/3 live tests, ~859 ms

Search all news and pages on the official website of University of California College of the Law, San Francisco and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"constitutional"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_uclawsf_search.search",
  "inputs": {
    "search": "constitutional",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.uclawsf.edu.

