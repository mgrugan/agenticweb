# House of Commons Oral and Written Questions

An API that allows querying all tabled oral and written questions, and motions for the House of Commons.

- **Category:** data
- **Website:** https://www.parliament.uk/
- **API:** https://oralquestionsandmotions-api.parliament.uk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Returns a list of Early Day Motions

`data.parliament_oralquest_early_day_motions.get` · `GET /EarlyDayMotions/list` · passed 3/3 live tests, ~351 ms

Get a list of Early Day Motions which meet the specified criteria. Only supports Published and Withdrawn status.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `parameters.edmIds` | no | array |  |
| `parameters.uINWithAmendmentSuffix` | no | string |  |
| `parameters.searchTerm` | no | string |  |
| `parameters.currentStatusDateStart` | no | string |  |
| `parameters.currentStatusDateEnd` | no | string |  |
| `parameters.isPrayer` | no | boolean |  |
| `parameters.memberId` | no | integer |  |
| `parameters.includeSponsoredByMember` | no | boolean |  |
| `parameters.tabledStartDate` | no | string |  |
| `parameters.tabledEndDate` | no | string |  |
| `parameters.statuses` | no | array |  |
| `parameters.orderBy` | no | string (DateTabledAsc, DateTabledDesc, TitleAsc, TitleDesc, SignatureCountAsc, …) |  |
| `parameters.skip` | no | integer |  |
| `parameters.take` | no | integer |  |

Example:

```json
{
  "action": "data.parliament_oralquest_early_day_motions.get",
  "inputs": {}
}
```

### Returns a list of oral questions

`data.parliament_oralquest_oral_questions.get` · `GET /oralquestions/list` · passed 3/3 live tests, ~1065 ms

A list of oral questions meeting the specified criteria.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `parameters.answeringDateStart` | no | string |  |
| `parameters.answeringDateEnd` | no | string |  |
| `parameters.questionType` | no | string (Substantive, Topical) |  |
| `parameters.oralQuestionTimeId` | no | integer |  |
| `parameters.askingMemberIds` | no | array |  |
| `parameters.uINs` | no | array |  |
| `parameters.answeringBodyIds` | no | array |  |
| `parameters.skip` | no | integer |  |
| `parameters.take` | no | integer |  |

Example:

```json
{
  "action": "data.parliament_oralquest_oral_questions.get",
  "inputs": {}
}
```

### Returns a list of oral question times

`data.parliament_oralquest_oral_question_times.get` · `GET /oralquestiontimes/list` · passed 3/3 live tests, ~108 ms

A list of oral question times meeting the specified criteria.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `parameters.answeringDateStart` | no | string |  |
| `parameters.answeringDateEnd` | no | string |  |
| `parameters.deadlineDateStart` | no | string |  |
| `parameters.deadlineDateEnd` | no | string |  |
| `parameters.oralQuestionTimeId` | no | integer |  |
| `parameters.answeringBodyIds` | no | array |  |
| `parameters.skip` | no | integer |  |
| `parameters.take` | no | integer |  |

Example:

```json
{
  "action": "data.parliament_oralquest_oral_question_times.get",
  "inputs": {}
}
```

## Site map

Crawled 1 page(s) on https://www.parliament.uk.

## Not used

- `/EarlyDayMotion/{id}`: needs inputs we can't fill without guessing (e.g. a record ID)

