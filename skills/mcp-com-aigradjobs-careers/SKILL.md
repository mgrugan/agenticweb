# AIGradJobs

Find early-career AI/ML jobs, compare salaries, review resumes and audit public GitHub portfolios.

Hosted MCP server `https://aigradjobs.com/mcp`, listed in the official MCP registry as `com.aigradjobs/careers`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find early-career AI jobs** (`search.careers_search_ai_jobs.search`): Use when a user wants to find or apply for AI jobs, machine learning jobs, data and software jobs, new-grad roles or internships. Find active direct-employer roles and verified application links. Do not use to submit an application. Supports multi-keyword search, city, employer, skill, remote, verified annual USD salary floor, pagination and sorting. Use experience_level='internship' for internships. Salary filters exclude undisclosed pay; remote does not mean worldwide. For a browsable list, pass the exact result to render_career_dashboard(view='jobs').
- **Compare skills with job requirements** (`search.careers_check_resume_fit.get`): Use when a candidate wants to tailor a resume, improve an application, identify relevant skills, or find AI jobs matching their experience. Compare a de-identified excerpt with actual job requirements and return ranked matches and gaps. Never infer credentials or submit an application.
- **Practice for an AI job interview** (`search.careers_get_interview_prep.get`): Retrieve tailored technical interview knockout questions and a weekend portfolio project for a specific role.
- **Benchmark disclosed salaries** (`search.careers_get_market_salary_benchmark.get`): Return disclosed annual USD pay statistics (range endpoints and median midpoint) and top skills from matching active job listings; no salary or currency guesses.
