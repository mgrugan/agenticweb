# US compliance and books health

US company filing obligations, plus a 25-check bookkeeping diagnostic. Sourced, dated, no signup.

Hosted MCP server `https://medianfi.com/mcp`, listed in the official MCP registry as `com.medianfi/compliance`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get company overview** (`tools.compliance_get_company_overview.get`): Who Median is, what it does, who it is for, how onboarding works, and how to get in touch or book an intro call.
- **Get pricing** (`tools.compliance_get_pricing.get`): Median’s accounting plans, starting prices for tax, Controller and fractional CFO services, and custom quotes for Scale accounting and finance systems.
- **List services** (`tools.compliance_list_services.get`): List Median’s accounting, controller, tax, finance systems, and fractional CFO support through Median, with a summary and page link for each.
- **List blog posts** (`tools.compliance_list_blog_posts.get`): List published articles from the Median blog, newest first. Optionally filter by category or a search term matched against the title.
- **Get confounding questions** (`tools.compliance_get_confounders.get`): Refinement step, NOT the place to start: call list_compliance_obligations first, then call this to narrow what is still genuinely open. Returns the facts that flip an answer, such as whether an employer of record is the legal employer. Pass every fact you already know and it returns only what those facts leave unsettled. These are things for YOU to look up in the user's own documents. They are not a questionnaire to send the user.
- **List compliance obligations** (`tools.compliance_list_compliance_obligations.get`): START HERE. Given whatever you know about a company, return the federal and state compliance obligations that apply, ordered by urgency with overdue items first, plus the specific questions that unblock the rest. Call it immediately with partial facts rather than interviewing the user first: it is designed for incomplete input, and every fact you are missing comes back as one precise question instead of the dozen generic ones you would otherwise ask. Then answer those and call it again. Defaults to a short actionable view; relay it roughly as written rather than expanding it into an essay, and
