# healthdata.nj.gov

Open data published by healthdata.nj.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://healthdata.nj.gov
- **API:** https://healthdata.nj.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Tuberculosis curative therapy completion rate within 12 months (percent of al…

`government.healthdata_nj_data_top1.get` · `GET /resource/hyxs-cyej.json` · passed 3/3 live tests, ~1449 ms

Ratio: Percentage of TB patients who completed treatment within 12 months, among all TB patients able to be treated within 1 year. Definition: Percentage of tuberculosis patients who complete curative therapy within 12 months Data Source: Tuberculosis Information Management System, Tuberculosis Control Program, Division of HIV, STD, and TB Services, New Jersey Department of He…

Example:

```json
{
  "action": "government.healthdata_nj_data_top1.get",
  "inputs": {}
}
```

### Percentage of obese adults (20+), New Jersey, by year: Beginning 2011

`government.healthdata_nj_data_top2.get` · `GET /resource/m6uv-5z4g.json` · passed 3/3 live tests, ~944 ms

Ratio: Percent of adults age 20 or older who are obese. Definition: Percentage of respondents age 20 or older who have a body mass index (BMI) greater than or equal to 30.0 kg/m2 calculated from self-reported weight and height. BMI is calculated by dividing weight in kilograms by the square of height in meters. Data Source: New Jersey Behavioral Risk Factor Survey, New Jersey…

Example:

```json
{
  "action": "government.healthdata_nj_data_top2.get",
  "inputs": {}
}
```

### Diabetes death rate (per 100,000), New Jersey, by year: Beginning 2010

`government.healthdata_nj_data_top3.get` · `GET /resource/2efk-s9c2.json` · passed 3/3 live tests, ~583 ms

Rate: Age-adjusted death rate, number of deaths due to diabetes, per 100,000 population. Definition: Deaths with diabetes as the underlying cause of death (ICD-10 codes: E10-E14). Data Sources: (1) Death Certificate Database, Office of Vital Statistics and Registry, New Jersey Department of Health (2) Population Estimates, State Data Center, New Jersey Department of Labor and…

Example:

```json
{
  "action": "government.healthdata_nj_data_top3.get",
  "inputs": {}
}
```

### HIV/AIDS transmission rate among adults and adolescents, New Jersey, by year:…

`government.healthdata_nj_data_top4.get` · `GET /resource/8jin-3bai.json` · passed 3/3 live tests, ~1295 ms

Rate: Number of new cases of HIV/AIDS infections per 100,000 population. Definition: The rate of HIV transmission among adolescents and adults age 13+ per 100,000 population. Data Source: New Jersey Enhanced HIV/AIDS Reporting System (eHARS) Division of HIV/AIDS, STD, and TB Services, New Jersey Department of Health

Example:

```json
{
  "action": "government.healthdata_nj_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on healthdata.nj.gov

`government.healthdata_nj_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~577 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"healthdata.nj.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.healthdata_nj_data_datasets.search",
  "inputs": {
    "domains": "healthdata.nj.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on healthdata.nj.gov

`government.healthdata_nj_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~725 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"hyxs-cyej"` |

Example:

```json
{
  "action": "government.healthdata_nj_data_rows.get",
  "inputs": {
    "dataset_id": "hyxs-cyej"
  }
}
```

## Site map

Crawled 1 page(s) on https://healthdata.nj.gov.
Forms found: 2 (2 search).
OpenSearch: https://healthdata.nj.gov/opensearch.xml

