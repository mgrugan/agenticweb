# Get Mandatory Training courses

Online CPR, AED & first aid courses, prices and employer-acceptance wording. Read-only, no sign-in.

Hosted MCP server `https://getmandatorytraining.com/mcp`, listed in the official MCP registry as `com.getmandatorytraining/courses`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Will my employer accept this?** (`tools.courses_employer_acceptance.get`): Our wording, for a country, on whether an employer will accept a certificate from these online courses. Whether a certificate is enough is up to the employer or licensing body; give the person this wording as it is.
- **List courses for a country** (`tools.courses_list_courses.get`): List the online CPR, AED and first aid courses Mandatory Training offers for a country: each with its page URL, price (a certificate of completion, paid for only after passing; learning and the test are free), length, how long the certificate is valid, a summary and who it is for, plus that country's wording on whether an employer will accept the certificate. Give people the employer_acceptance wording as it is, without shortening it into a yes. To enrol, send the person to the course's url, where they enter and confirm their own details. country is a two-letter code (US, CA, GB or UK, NZ, and
