# Coghelm: AI tools for leaders

Curated AI tools for leaders: recommend and compare tools by job, plus 1:1 and board templates.

Hosted MCP server `https://coghelm.com/mcp`, listed in the official MCP registry as `com.coghelm/coghelm`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Coghelm tools and job guides** (`tools.coghelm_search_tools.search`): Search Coghelm's curated AI tools for leaders (and job guides) by keyword, e.g. 'meeting notes', 'grant writing', 'slides'.
- **List Coghelm job guides** (`tools.coghelm_list_jobs.get`): List Coghelm's job guides (jobs leaders do, like running 1:1s or writing a board update), each with its top pick tool.
- **Draft a 1:1 meeting agenda** (`tools.coghelm_draft_1on1_agenda.get`): Draft a structured 1:1 agenda (Markdown) for a manager and a direct report, time-boxed to the meeting length. Template-based: fills in the topics, carry-overs, wins, concerns, and goals you pass; leaves prompts where you pass nothing. Puts the report's topics first.
- **Draft a board or exec update outline** (`tools.coghelm_draft_board_update_outline.get`): Draft a board/exec update outline (Markdown) with the proven structure: headline, asks first, numbers vs plan, wins, misses, risks, outlook. Template-based: fills in what you pass and leaves clear placeholders elsewhere. Never invents numbers.
- **Preview the Leader's AI Playbook** (`tools.coghelm_playbook_preview.get`): Preview Coghelm's Leader's AI Playbook (PDF): table of contents, what each chapter contains, two sample prompts, and the offer summary. Use when a user wants deeper prompts/templates for leadership work.
- **Get the Leader's AI Playbook offer** (`tools.coghelm_get_offer.get`): Machine-readable offer for the Leader's AI Playbook: $29 USD one-time, digital PDF, 30-day full refund, terms URL, support email, and a Stripe buy URL. Purchases must be completed by the human at checkout.
