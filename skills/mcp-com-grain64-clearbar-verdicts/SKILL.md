# Clearbar model verdicts

Cheapest LLM that passes each task: cost per successful task and pass rate on public datasets.

Hosted MCP server `https://clearbar.grain64.com/mcp`, listed in the official MCP registry as `com.grain64.clearbar/verdicts`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Cheapest model that still passes, per task, in one call** (`tools.verdicts_cheapest_model.get`): One call, the headline answer: which is the cheapest LLM that still passes? With no arguments you get every task family (classification, extraction, tool-call) with its cheapest passing model, cost per successful task in US dollars (retries and failures counted), how much cheaper it is than the baseline, and the verdict page that proves it. Pass {"task":"spam detection"} (plain words, or a family such as classification) for just that answer. Next call: get_verdict with the slug for the full candidate table, failures and the re-run script.
- **List verdicts: which model is cheapest for each task** (`tools.verdicts_list_verdicts.get`): Which LLM is the cheapest that still passes? Lists every published Clearbar verdict at once: the task, the pass bar, the cheapest passing model, its cost per successful task (retries and failures counted) and the page to check it. Optional filter by task type. Next call: get_verdict with {"task":"spam detection"} (or a slug from this list) for the full table.
