# policedata.coloradosprings.gov

Open data published by policedata.coloradosprings.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://policedata.coloradosprings.gov
- **API:** https://policedata.coloradosprings.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Crime Level Data

`government.policedata_colorados_top1.get` · `GET /resource/bc88-hemr.json` · passed 3/3 live tests, ~344 ms

This dataset includes all criminal offenses reported to the Colorado Springs Police Department. Each case report (incident) may have several offenses. Each offense may have multiple suspects and/or victims. Important: This dataset provided by CSPD does not apply the same counting rules as official data reported to the Colorado Bureau of Investigations and the Federal Bureau of…

Example:

```json
{
  "action": "government.policedata_colorados_top1.get",
  "inputs": {}
}
```

### Crash Data

`government.policedata_colorados_top2.get` · `GET /resource/bjpt-tkzq.json` · passed 3/3 live tests, ~797 ms

This dataset contains all traffic crashes reported to CSPD . This dataset may be tied to the Tickets and Citations dataset by ticket number.

Example:

```json
{
  "action": "government.policedata_colorados_top2.get",
  "inputs": {}
}
```

### Officer Involved Shootings_2010-2025

`government.policedata_colorados_top4.get` · `GET /resource/jmq7-sp2e.json` · passed 3/3 live tests, ~262 ms

Data representing CSPD officer-involved shootings from 2010 to current

Example:

```json
{
  "action": "government.policedata_colorados_top4.get",
  "inputs": {}
}
```

### Search the datasets published on policedata.coloradosprings.gov

`government.policedata_colorados_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~53 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"policedata.coloradosprings.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.policedata_colorados_datasets.search",
  "inputs": {
    "domains": "policedata.coloradosprings.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on policedata.coloradosprings.gov

`government.policedata_colorados_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~523 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"bc88-hemr"` |

Example:

```json
{
  "action": "government.policedata_colorados_rows.get",
  "inputs": {
    "dataset_id": "bc88-hemr"
  }
}
```

## Site map

Crawled 1 page(s) on https://policedata.coloradosprings.gov.
Forms found: 2 (2 search).
OpenSearch: https://policedata.coloradosprings.gov/opensearch.xml

## Not used

- `/resource/jw9n-x43p.json`: failed live test: timeout

