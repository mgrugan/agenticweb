# RealRun

Independent AI model test scores on 5 tasks: inbox, scheduling, receipts, finance, support replies.

Hosted MCP server `https://realrun.baseledgerip.com/mcp`, listed in the official MCP registry as `com.baseledgerip.realrun/realrun`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List tested tasks** (`finance.realrun_list_tasks.get`): List the everyday tasks RealRun has tested AI models on, with item counts, test dates, results pages and playbook prices.
- **Get model scores for a task** (`finance.realrun_get_scores.get`): Headline scores for every model RealRun tested on a task, best first, with cost tier and the metric definition.
- **Recommend a model for a task** (`finance.realrun_recommend_model.get`): Recommend which AI model to use for a task given a priority: 'accuracy', 'cost' or 'balanced'. Never recommends models RealRun flagged as not recommended.
- **Get safety warnings for a task** (`finance.realrun_get_warnings.get`): Models RealRun flagged as not recommended or needing caution on a task (scam failures, invented data, inconsistency).
