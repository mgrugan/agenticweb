# Norwegian National School Register (NSR)

The official register of schools and school owners in Norway from the Directorate for Education: names, organisation numbers, addresses, school type and whether the school is active.

- **Category:** government
- **Website:** https://data-nsr.udir.no/swagger/index.html
- **API:** https://data-nsr.udir.no
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get one Norwegian school by organisation number

`government.norway_school_regist_schools.get` · `GET /v4/enhet/{orgnr}` · passed 3/3 live tests, ~254 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `orgnr` | yes | string | `"972215074"` |

Example:

```json
{
  "action": "government.norway_school_regist_schools.get",
  "inputs": {
    "orgnr": "972215074"
  }
}
```

### Page through all registered schools and school owners in Norway

`government.norway_school_regist_schools2.get` · `GET /v4/enheter` · passed 3/3 live tests, ~698 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `sidenummer` | yes | integer | `1` |
| `antallPerSide` | yes | integer | `5` |

Example:

```json
{
  "action": "government.norway_school_regist_schools2.get",
  "inputs": {
    "sidenummer": 1,
    "antallPerSide": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://data-nsr.udir.no.

