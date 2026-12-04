# ePerusteet (Finnish National Curricula and Qualifications)

Search Finland's national core curricula and vocational qualification requirements published by the Finnish National Agency for Education.

- **Category:** education
- **Website:** https://eperusteet.opintopolku.fi/
- **API:** https://eperusteet.opintopolku.fi
- **robots.txt:** 14 rules apply, crawl delay 30s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search Finnish national curricula and qualification requirements

`education.eperusteet_finland_c_curriculum.get` · `GET /eperusteet-service/api/external/perusteet` · passed 3/3 live tests, ~319 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `nimi` | no | string |  |
| `kieli` | no | string |  |
| `sivukoko` | yes | integer | `3` |
| `sivu` | no | integer |  |

Example:

```json
{
  "action": "education.eperusteet_finland_c_curriculum.get",
  "inputs": {
    "sivukoko": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://eperusteet.opintopolku.fi.

