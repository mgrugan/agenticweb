# BJS National Crime Victimization Survey

Read person-level records from the Bureau of Justice Statistics' National Crime Victimization Survey, filtered by year and age group.

- **Category:** data
- **Website:** https://bjs.ojp.gov/national-crime-victimization-survey-ncvs-api
- **API:** https://api.ojp.gov
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Personal victimization records

`data.us_bjs_crime_victimi_crime.get` · `GET /bjsdataset/v1/gcuy-rt5g.json` · passed 3/3 live tests, ~1007 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `year` | yes | string | `"2022"` |
| `ager` | yes | string | `"1"` |

Example:

```json
{
  "action": "data.us_bjs_crime_victimi_crime.get",
  "inputs": {
    "year": "2022",
    "ager": "1"
  }
}
```

## Site map

Crawled 3 page(s) on https://bjs.ojp.gov.

