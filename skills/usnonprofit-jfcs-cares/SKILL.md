# Jewish Family & Children's Service of the Suncoast

The official website of Jewish Family & Children's Service of the Suncoast: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://jfcs-cares.org
- **API:** https://jfcs-cares.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Jewish Family & Children's Service of the …

`social.usnonprofit_jfcs_car_news.search` · `GET /posts` · passed 3/3 live tests, ~692 ms

Latest news, announcements and notices published on the official website of Jewish Family & Children's Service of the Suncoast, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_jfcs_car_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Jewish Family & Children's Service of t…

`social.usnonprofit_jfcs_car_pages.search` · `GET /pages` · passed 3/3 live tests, ~819 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Jewish Family & Children's Service of the Suncoast.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_jfcs_car_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Jewish Family & Children's Servi…

`social.usnonprofit_jfcs_car_search.search` · `GET /search` · passed 3/3 live tests, ~1087 ms

Search all news and pages on the official website of Jewish Family & Children's Service of the Suncoast and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"essential"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_jfcs_car_search.search",
  "inputs": {
    "search": "essential",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://jfcs-cares.org.

