# Professional Children's School

The official website of Professional Children's School: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://pcs-nyc.org
- **API:** https://pcs-nyc.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Professional Children's School

`education.usschool_pcs_nyc_news.search` · `GET /posts` · passed 3/3 live tests, ~2660 ms

Latest news, announcements and notices published on the official website of Professional Children's School, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_pcs_nyc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Professional Children's School

`education.usschool_pcs_nyc_pages.search` · `GET /pages` · passed 3/3 live tests, ~2905 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Professional Children's School.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_pcs_nyc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Professional Children's School

`education.usschool_pcs_nyc_search.search` · `GET /search` · passed 3/3 live tests, ~1880 ms

Search all news and pages on the official website of Professional Children's School and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"announced"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_pcs_nyc_search.search",
  "inputs": {
    "search": "announced",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://pcs-nyc.org.

