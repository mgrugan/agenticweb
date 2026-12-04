# AI Setups That Work

Search step-by-step AI setups for small business, work and home. Tested setups first.

Hosted MCP server `https://www.aisetupsthatwork.com/api/mcp`, listed in the official MCP registry as `com.aisetupsthatwork/setups`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search AI setups** (`search.setups_search_setups.search`): Find AI setups for a job, such as "chase late invoices" or "reply to Google reviews". Returns the best matches with Tested setups ranked first, each with its page link.
- **Find Tested setups** (`search.setups_find_tested_setups.search`): Only setups that were run for real (label "tested"), best matches first, each with its page link and a note on how it was tested. Leave the query empty to list them.
- **Check a prompt for guardrails** (`search.setups_check_guardrails.get`): A simple pattern check, not a security review. Flags send, post, pay, delete or book words with no approval step, card-number-like digits, and mentions of passwords or API keys. Runs on the text only; nothing is sent or saved.
- **Get the Portable AI Office link** (`search.setups_get_portable_office_link.get`): The link to the free Portable AI Office: a Business Brain file and six bots for Claude, ChatGPT or Grok Bot.
- **Start the guided setup** (`search.setups_start_guided_setup.get`): Begin here with a beginner. Returns the four-step path for setting up one bot for one job, the first questions to ask the owner, and the ground rules (one job at a time, draft only, Ask first wins).
- **List tested setups** (`search.setups_list_tested_setups.get`): Lists setup recipes, tested ones first. Each has the job, the first message to paste, the Ask first rules it needs, and honest notes on how the test went and what went wrong.
