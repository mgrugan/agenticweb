# BetterShell Resume Builder

Tailors a resume or CV to a job: a one-page PDF from your own experience, with every change shown.

Hosted MCP server `https://bettershell.ai/mcp`, listed in the official MCP registry as `ai.bettershell/resume-builder`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Review a résumé** (`tools.resume_builder_review_resume.get`): Measures the person's résumé the way BetterShell lays out a page and returns the facts for a review: how much of a page it fills, which jobs have one line, lines with no number or result, lines that open with what they were assigned rather than what they did, lines that run long, missing contact details, and, with a posting, the tools and terms it names that the résumé never does. Use it when the person asks for feedback, a critique or a review of their résumé or CV. It saves nothing. It returns facts; you give the review.
- **Read the saved profile** (`tools.resume_builder_get_profile.get`): Returns the person's saved BetterShell profile: every job, project and activity with its lines, and their skills, in their own words. Use it to ask about their work one job at a time, to see what a job needs that the profile lacks, or to search for jobs that fit it.
- **Show the job search** (`tools.resume_builder_list_applications.get`): Shows the person's applications in BetterShell and the stage each reached, with how many got a phone screen or an interview, which have waited for a reply, and repeats at one employer. Use it when they ask how their search is going or what to follow up on.
- **Interview prep** (`tools.resume_builder_interview_prep.get`): For one application, returns the page that was sent, the person's own lines that page left off, and the posting, to prepare them for that interview from what the employer will be holding.
