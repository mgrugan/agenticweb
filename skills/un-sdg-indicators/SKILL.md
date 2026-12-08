# UN Sustainable Development Goals Data

The United Nations' official database for the Sustainable Development Goals: the goals and targets, and country figures for each indicator, often used in ESG and impact reporting.

- **Category:** business
- **Website:** https://unstats.un.org/sdgs/UNSDGAPIV5/swagger/index.html
- **API:** https://unstats.un.org
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### The 17 Sustainable Development Goals

`business.un_sdg_indicators_sdg.get` · `GET /sdgapi/v1/sdg/Goal/List` · passed 3/3 live tests, ~175 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `includechildren` | yes | boolean | `false` |

Example:

```json
{
  "action": "business.un_sdg_indicators_sdg.get",
  "inputs": {
    "includechildren": false
  }
}
```

### Targets and indicators under one goal

`business.un_sdg_indicators_sdg2.get` · `GET /sdgapi/v1/sdg/Goal/{goal}/Target/List` · passed 3/3 live tests, ~127 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `goal` | yes | string | `"13"` |
| `includechildren` | yes | boolean | `true` |

Example:

```json
{
  "action": "business.un_sdg_indicators_sdg2.get",
  "inputs": {
    "goal": "13",
    "includechildren": true
  }
}
```

### Country figures for one indicator

`business.un_sdg_indicators_sdg3.get` · `GET /sdgapi/v1/sdg/Indicator/Data` · passed 3/3 live tests, ~926 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `indicator` | yes | string | `"8.10.2"` |
| `areaCode` | yes | string | `"840"` |
| `pageSize` | no | integer | `5` |

Example:

```json
{
  "action": "business.un_sdg_indicators_sdg3.get",
  "inputs": {
    "indicator": "8.10.2",
    "areaCode": "840",
    "pageSize": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://unstats.un.org.

