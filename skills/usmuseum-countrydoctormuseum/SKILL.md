# Country Doctor Museum

The official website of Country Doctor Museum (Bailey, NC): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://countrydoctormuseum.org
- **API:** https://countrydoctormuseum.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find pages on the official website of Country Doctor Museum

`places.usmuseum_countrydoct_pages.search` · `GET /pages` · passed 3/3 live tests, ~2203 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Country Doctor Museum (Bailey, NC).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_countrydoct_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Country Doctor Museum

`places.usmuseum_countrydoct_search.search` · `GET /search` · passed 3/3 live tests, ~1543 ms

Search all news and pages on the official website of Country Doctor Museum (Bailey, NC) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"mammography"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_countrydoct_search.search",
  "inputs": {
    "search": "mammography",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://countrydoctormuseum.org.

## Not used

- `/posts`: failed live test: HTTP 403

