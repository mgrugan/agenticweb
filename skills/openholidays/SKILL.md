# OpenHolidays

Public holidays for European countries, so you know when shops, offices and transport run differently.

- **Category:** travel
- **Website:** https://www.openholidaysapi.org
- **API:** https://openholidaysapi.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Countries with holiday data

`travel.openholidays_countries.list` · `GET /Countries` · passed 3/3 live tests, ~125 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `languageIsoCode` | no | string |  |

Example:

```json
{
  "action": "travel.openholidays_countries.list",
  "inputs": {}
}
```

### Public holidays in a country between two dates

`travel.openholidays_holidays.list` · `GET /PublicHolidays` · passed 3/3 live tests, ~125 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `countryIsoCode` | yes | string | `"PT"` |
| `validFrom` | yes | string | `"2026-12-01"` |
| `validTo` | yes | string | `"2026-12-31"` |
| `languageIsoCode` | no | string |  |

Example:

```json
{
  "action": "travel.openholidays_holidays.list",
  "inputs": {
    "countryIsoCode": "PT",
    "validFrom": "2026-12-01",
    "validTo": "2026-12-31"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.openholidaysapi.org.
Forms found: 2 (1 search).

