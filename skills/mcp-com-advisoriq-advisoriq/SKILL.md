# AdvisorIQ

CE rules for US advisors by designation and state, plus independent wealth RIA data, with sources.

Hosted MCP server `https://mcp.advisoriq.com`, listed in the official MCP registry as `com.advisoriq/advisoriq`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **IAR CE in every state** (`data.advisoriq_iar_ce_states.get`): Every jurisdiction on NASAA's IAR CE map with its status this year (in effect, adopted and starting later, not adopted), the counts, the requirement where it applies, and the open questions about the list. Use for any "which states require IAR CE" question.
- **Compliance deadlines** (`data.advisoriq_compliance_deadlines.get`): Confirmed regulatory and CE deadlines for advisers and their firms between two dates (default: today to a year out), each with the rule that sets the date, its official source and the date checked. Filter with applies_to: ria (investment adviser firms), iar (investment adviser representatives), rep (FINRA registered representatives), 13f (13F filers), private_funds (private fund advisers). Deadlines not yet confirmed are withheld and counted.
- **Upcoming AdvisorIQ webinars** (`data.advisoriq_upcoming_webinars.get`): Live AdvisorIQ webinars scheduled from now, soonest first, with the time in Eastern, presenters, sponsor, and the CE credit each offers with its approval status. Filter by topic and by credit (CFP, IWI, CFA or IAR; only approved credit matches). Credit marked pending is not yet approved by the body.
- **AdvisorIQ replays** (`data.advisoriq_replays.get`): Published replays of AdvisorIQ webinars, newest first, with length, sponsor, and self-study CE credit where a body approved it. A replay earns CE only where the body approved a self-study version.
- **Search AdvisorIQ research** (`data.advisoriq_search_research.search`): Published AdvisorIQ research articles matching words in the title, summary or text, newest first. Then get_article with a slug to read one.
- **Find an RIA firm** (`data.advisoriq_search_ria_firms.search`): Find independent wealth management RIAs (SEC or state registered) in AdvisorIQ's directory by part of the firm's name, its CRD number or SEC 801- number, or its main office city, optionally within one state. Returns at most 25 firms, best name matches first and then by assets, each with CRD, city, state, registration, regulatory assets under management and its AdvisorIQ page. Set include_bd_affiliated to also search broker-dealer affiliated wealth firms such as the wirehouses. Asset managers, private fund managers and pension consultants are not in the directory. Use it to get the CRD for get_
