# openperformance.edmonton.ca

Open data published by openperformance.edmonton.ca: search its datasets and read their rows.

- **Category:** government
- **Website:** https://openperformance.edmonton.ca
- **API:** https://openperformance.edmonton.ca
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Inflation Rate Edmonton CMA

`government.openperformance_edmo_top1.get` · `GET /resource/u7wz-jhk9.json` · passed 3/3 live tests, ~2237 ms

Changes in Statistics Canada's Consumer Price Index (CPI) measures the rate of price change for goods and services bought by an average consumer in Edmonton. The CPI does not reflect the type of expenditures required to deliver municipal goods and services, such as construction materials, public transit equipment and professional services. It is worth noting that the CPI is no…

Example:

```json
{
  "action": "government.openperformance_edmo_top1.get",
  "inputs": {}
}
```

### Leisure Centres And Recreation Centres Attendance Data

`government.openperformance_edmo_top2.get` · `GET /resource/iaa7-x8kk.json` · passed 3/3 live tests, ~610 ms

Leisure Centres and Recreation Centre Attendance measures the year to date total attendance at Leisure Centres and following facilities: "Clareview Community Recreation Centre", "Terwillegar Community Recreation Centre", "The Meadows Community Recreation Centre", "Kinsmen Sports Centre", "Commonwealth Community Recreation Centre", "ACT Aquatic & Recreation Centre", "Londonderr…

Example:

```json
{
  "action": "government.openperformance_edmo_top2.get",
  "inputs": {}
}
```

### Major Attractions Attendance

`government.openperformance_edmo_top3.get` · `GET /resource/jy6g-t358.json` · passed 3/3 live tests, ~2151 ms

Major Attractions Attendance measures year to date attendance at major City of Edmonton attractions which include John Janzen Nature Centre, Muttart Conservatory and the Edmonton Valley Zoo.

Example:

```json
{
  "action": "government.openperformance_edmo_top3.get",
  "inputs": {}
}
```

### ConnectEdmonton Raw Data

`government.openperformance_edmo_top4.get` · `GET /resource/7fhm-5ip2.json` · passed 3/3 live tests, ~602 ms

Example:

```json
{
  "action": "government.openperformance_edmo_top4.get",
  "inputs": {}
}
```

### Search the datasets published on openperformance.edmonton.ca

`government.openperformance_edmo_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~68 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"openperformance.edmonton.ca"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.openperformance_edmo_datasets.search",
  "inputs": {
    "domains": "openperformance.edmonton.ca",
    "limit": 10
  }
}
```

### Get rows from any dataset on openperformance.edmonton.ca

`government.openperformance_edmo_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~1963 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"u7wz-jhk9"` |

Example:

```json
{
  "action": "government.openperformance_edmo_rows.get",
  "inputs": {
    "dataset_id": "u7wz-jhk9"
  }
}
```

## Site map

Crawled 1 page(s) on https://openperformance.edmonton.ca.
Forms found: 2 (2 search).

