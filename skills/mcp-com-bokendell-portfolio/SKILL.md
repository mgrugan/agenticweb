# Bo Kendell — Portfolio

Bo Kendell's portfolio: projects, writing, work history, resume, and live activity.

Hosted MCP server `https://bokendell.com/mcp`, listed in the official MCP registry as `com.bokendell/portfolio`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List projects** (`tools.portfolio_list_projects.get`): Return every portfolio project (title, brief description, lifecycle, tech stack). Use get_project for the full body + screenshots.
- **List posts** (`tools.portfolio_list_posts.get`): Published posts, newest first. Returns metadata only — call get_post for the full body.
- **Get experience timeline** (`tools.portfolio_get_experience.get`): Employment, education, projects, certifications, and awards — the full timeline.
- **Get profile** (`tools.portfolio_get_profile.get`): Bo's name, bio, current role, social links. The canonical 'who is this person' summary.
- **Get tech stack** (`tools.portfolio_get_tech_stack.get`): Technologies Bo works with, grouped by category.
- **Get live activity** (`tools.portfolio_get_activity.get`): Current GitHub contributions + LeetCode stats. Changes throughout the day — call fresh each time rather than caching.
