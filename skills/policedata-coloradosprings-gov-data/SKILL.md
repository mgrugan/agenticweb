# policedata.coloradosprings.gov

Open data published by policedata.coloradosprings.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://policedata.coloradosprings.gov
- **API:** https://policedata.coloradosprings.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Crime Level Data

`government.policedata_colorados_top1.get` · `GET /resource/bc88-hemr.json` · passed 3/3 live tests, ~298 ms

This dataset includes all criminal offenses reported to the Colorado Springs Police Department. Each case report (incident) may have several offenses. Each offense may have multiple suspects and/or victims. Important: This dataset provided by CSPD does not apply the same counting rules as official data reported to the Colorado Bureau of Investigations and the Federal Bureau of…

Example:

```json
{
  "action": "government.policedata_colorados_top1.get",
  "inputs": {}
}
```

### Crash Data

`government.policedata_colorados_top2.get` · `GET /resource/bjpt-tkzq.json` · passed 3/3 live tests, ~991 ms

This dataset contains all traffic crashes reported to CSPD . This dataset may be tied to the Tickets and Citations dataset by ticket number.

Example:

```json
{
  "action": "government.policedata_colorados_top2.get",
  "inputs": {}
}
```

### Arrest Data with all Offenses and Demographic Detail

`government.policedata_colorados_top3.get` · `GET /resource/jw9n-x43p.json` · passed 3/3 live tests, ~668 ms

This dataset includes all arrests with all offenses listed for each arrest. Each offense lists the demographic information for the person arrested for that offense. There may be multiple offenses for an arrestee. This dataset should only be used for counting the number of offenses related to arrests.

Example:

```json
{
  "action": "government.policedata_colorados_top3.get",
  "inputs": {}
}
```

### Officer Involved Shootings_2010-2025

`government.policedata_colorados_top4.get` · `GET /resource/jmq7-sp2e.json` · passed 3/3 live tests, ~263 ms

Data representing CSPD officer-involved shootings from 2010 to current

Example:

```json
{
  "action": "government.policedata_colorados_top4.get",
  "inputs": {}
}
```

### Search the datasets published on policedata.coloradosprings.gov

`government.policedata_colorados_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~1122 ms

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

`government.policedata_colorados_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~496 ms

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

