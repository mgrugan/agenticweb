# FireBrowse Beta

A simple and elegant way to explore cancer data

- **Category:** data
- **Website:** https://firebrowse.org
- **API:** https://firebrowse.org/api/v1
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Retrieve links to summary reports from Firehose analysis runs

`data.firebrowse_analyses.list` · `GET /Analyses/Reports` · passed 3/3 live tests, ~144 ms

This service returns URLs to the analysis result reports for runs of the Broad Institute GDAC Firehose analysis pipeline. At least one year of run reports are maintained in the database, but the reports from the latest run will be returned by default. The set of <a href="https://confluence.broadinstitute.org/display/GDAC/Nozzle">Nozzle</a> reports returned may be filtered by disease cohort, report

| Input | Required | Type | Tested with |
|---|---|---|---|
| `format` | no | string (json, tsv, csv) |  |
| `date` | no | array |  |
| `cohort` | no | array |  |
| `name` | no | array |  |
| `type` | no | array |  |
| `page` | no | array |  |
| `page_size` | no | array | `"5"` |
| `sort_by` | no | string (date, cohort, type, name) |  |

Example:

```json
{
  "action": "data.firebrowse_analyses.list",
  "inputs": {
    "page_size": "5"
  }
}
```

### Retrieve standard data archives

`data.firebrowse_archives.get` · `GET /Archives/StandardData` · passed 3/3 live tests, ~53 ms

This service returns the archive URLs for our Firehose standard data runs, providing a RESTful interface similar in spirit to the command line <a href="https://confluence.broadinstitute.org/display/GDAC/Download">firehose_get</a> tool. The archives can be filtered based on date, cohort, data type, platform, center, data level, and protocol.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `format` | no | string (json, tsv, csv) |  |
| `date` | no | array |  |
| `cohort` | no | array |  |
| `data_type` | no | array |  |
| `tool` | no | array |  |
| `platform` | no | array |  |
| `center` | no | array |  |
| `level` | no | array |  |
| `protocol` | no | array |  |
| `page` | no | array |  |
| `page_size` | no | array | `"5"` |
| `sort_by` | no | string (cohort, protocol, center, data_type, level, …) |  |

Example:

```json
{
  "action": "data.firebrowse_archives.get",
  "inputs": {
    "page_size": "5"
  }
}
```

## Site map

Crawled 3 page(s) on https://firebrowse.org.
Forms found: 1 (1 search).

## Not used

- `/Analyses/mRNASeq/Quartiles`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/Metadata/HeartBeat`: housekeeping endpoint (health/version), not useful to people
- `/Metadata/SampleType/Barcode/{TCGA_Barcode}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/Metadata/SampleType/Code/{code}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/Metadata/SampleType/ShortLetterCode/{short_letter_code}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/Analyses/CopyNumber/Genes/All`: failed live test: HTTP 400
- `/Analyses/CopyNumber/Genes/Amplified`: failed live test: HTTP 400
- `/Analyses/CopyNumber/Genes/Deleted`: failed live test: HTTP 400
- `/Analyses/CopyNumber/Genes/Focal`: failed live test: HTTP 400
- `/Analyses/CopyNumber/Genes/Thresholded`: failed live test: HTTP 400
- `/Analyses/FeatureTable`: failed live test: HTTP 400
- `/Analyses/Mutation/MAF`: failed live test: HTTP 400
- `/Analyses/Mutation/SMG`: failed live test: HTTP 400

