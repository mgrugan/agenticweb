# AIML Rounds

Free AI/ML interview prep: lessons, system design, quizzes, mock interviews and AI/ML jobs in India.

Hosted MCP server `https://mcp.aimlrounds.com/mcp`, listed in the official MCP registry as `com.aimlrounds/aimlrounds`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search lessons** (`tools.aimlrounds_search.search`): Search AIML Rounds lessons by keywords or an interview question. Filter by track (fundamentals, ai-engineering, system-design, papers), type (concept, interview, design, paper) or section/part name. Returns lesson ids for get_lesson.
- **Browse contents** (`tools.aimlrounds_browse.get`): Browse the site's table of contents. No arguments: the 4 tracks with their parts and sections. With track: every section and lesson in it (optionally narrowed by part).
- **Role roadmap** (`tools.aimlrounds_roadmap.get`): The study roadmap for a role (AI Engineer, ML Engineer, Data Scientist): topics in order, core vs useful, each with its lessons and quiz. No role: list the roles.
- **Topic quiz** (`tools.aimlrounds_quiz.get`): Multiple-choice questions for a roadmap topic (e.g. 'Linear algebra', 'RAG', 'Inference and serving'). Answers stay hidden unless reveal_answers is true: ask the learner first, then call again with reveal_answers to grade and explain. No topic: list topics.
- **AI/ML jobs in India** (`tools.aimlrounds_jobs.get`): AI/ML job postings in India from the last 7 days (100+ companies, refreshed daily), newest first, with direct apply links to the company's careers page. Most jobs include skills and key requirement lines from the job description, useful for matching against a resume. Filter by keywords (title or skill), company, city or years of experience.
- **What's new** (`tools.aimlrounds_whats_new.get`): Lessons, designs, quizzes and mock rounds added to the site recently, newest first.
