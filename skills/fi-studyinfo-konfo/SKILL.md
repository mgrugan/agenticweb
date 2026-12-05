# Studyinfo Finland (Opintopolku course search)

Search every study programme offered in Finland, from vocational courses to university degrees, in Finland's official study portal.

- **Category:** education
- **Website:** https://opintopolku.fi/konfo/en/
- **API:** https://opintopolku.fi
- **robots.txt:** 14 rules apply, crawl delay 30s
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search Finnish study programmes by keyword

`education.fi_studyinfo_konfo_courses.search` · `GET /konfo-backend/search/koulutukset` · passed 3/3 live tests, ~1286 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `keyword` | yes | string | `"mathematics"` |
| `size` | yes | integer | `5` |
| `lng` | yes | string | `"en"` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "education.fi_studyinfo_konfo_courses.search",
  "inputs": {
    "keyword": "mathematics",
    "size": 5,
    "lng": "en"
  }
}
```

## Site map

Crawled 1 page(s) on https://opintopolku.fi.

