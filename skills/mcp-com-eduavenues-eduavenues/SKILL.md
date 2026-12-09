# EduAvenues

Admissions facts for selective high schools and colleges, plus enrolled family course progress.

Hosted MCP server `https://tjprep.eduavenues.com/api/mcp`, listed in the official MCP registry as `com.eduavenues/eduavenues`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **TJHSST admissions facts** (`tools.eduavenues_tj_admissions_facts.get`): Official TJHSST (Thomas Jefferson High School for Science and Technology) admissions facts from FCPS data EduAvenues obtained, including FOIA responses not published elsewhere: admission rates by middle school, class year, gender, race/ethnicity and experience factors (economically disadvantaged, multilingual learners, students with disabilities), average GPA of admitted, waitpooled and rejected applicants, and the 2026-27 application and test dates. Use view "overview" for the big picture and dates, "middle_school" with a school name, or "class_year" with a year (2025-2029). Rates only, each 
- **Selective admissions calendar** (`tools.eduavenues_application_calendar.get`): Upcoming published application dates (open houses, applications, tests, decisions) for selective high schools, TJHSST and selective colleges, in date order with the source for each. Give school names to narrow it, or none for every school EduAvenues covers. College application deadlines are listed by plan (Early Decision, Early Action, Regular Decision).
