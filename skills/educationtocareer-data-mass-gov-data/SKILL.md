# educationtocareer.data.mass.gov

Open data published by educationtocareer.data.mass.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://educationtocareer.data.mass.gov
- **API:** https://educationtocareer.data.mass.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### MCAS Achievement Results

`government.educationtocareer_da_top1.get` · `GET /resource/i9w6-niyt.json` · passed 3/3 live tests, ~378 ms

This dataset contains MCAS results since 2017, including achievement level, participation rate, average scaled score, and average student growth percentile. The Massachusetts Comprehensive Assessment System (MCAS) is a statewide assessment administered to help parents, students, educators, and policymakers determine where districts, schools, and students are meeting expectatio…

Example:

```json
{
  "action": "government.educationtocareer_da_top1.get",
  "inputs": {}
}
```

### District Expenditures by Spending Category

`government.educationtocareer_da_top2.get` · `GET /resource/er3w-dyti.json` · passed 3/3 live tests, ~259 ms

This dataset includes expenditure data reported by school districts, charter schools, and virtual schools starting with fiscal year 2009. It also includes student enrollment, demographic, and performance indicators as well as teacher salary and staffing data. In addition to showing the overall cost per pupil, this dataset provides detail about how much districts spend in major…

Example:

```json
{
  "action": "government.educationtocareer_da_top2.get",
  "inputs": {}
}
```

### School Expenditures by Spending Category

`government.educationtocareer_da_top3.get` · `GET /resource/i5up-aez6.json` · passed 3/3 live tests, ~250 ms

This dataset contains school-level expenditures reported by major functional spending category starting with fiscal year 2019. It also includes school-level enrollment, demographic, and performance indicators as well as teacher salary and staffing data. The dataset shows school-level per pupil expenditures by major functional expenditure categories and funding sources, includi…

Example:

```json
{
  "action": "government.educationtocareer_da_top3.get",
  "inputs": {}
}
```

### Enrollment: Grade, Race/Ethnicity, Gender, and Selected Populations

`government.educationtocareer_da_top4.get` · `GET /resource/t8td-gens.json` · passed 3/3 live tests, ~515 ms

This dataset contains student enrollment data for all Massachusetts public schools and districts since 1994. It is a wide file with three groups of columns representing the following enrollment indicators: Number of students by grade, including pre-kindergarten (PK), kindergarten (K) and special education beyond 12th grade (SP) Percent of students by race and gender Number and…

Example:

```json
{
  "action": "government.educationtocareer_da_top4.get",
  "inputs": {}
}
```

### Search the datasets published on educationtocareer.data.mass.gov

`government.educationtocareer_da_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~183 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"educationtocareer.data.mass.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.educationtocareer_da_datasets.search",
  "inputs": {
    "domains": "educationtocareer.data.mass.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on educationtocareer.data.mass.gov

`government.educationtocareer_da_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~277 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"i9w6-niyt"` |

Example:

```json
{
  "action": "government.educationtocareer_da_rows.get",
  "inputs": {
    "dataset_id": "i9w6-niyt"
  }
}
```

## Site map

Crawled 1 page(s) on https://educationtocareer.data.mass.gov.
Forms found: 2 (2 search).
OpenSearch: https://educationtocareer.data.mass.gov/opensearch.xml

