# Part 107 Mock Test — FAA Drone Exam Practice & METAR Decoder

Deterministic FAA Part 107 sample questions, rule-based grading, and METAR/TAF weather decoder.

Hosted MCP server `https://part107mocktest.com/api/mcp`, listed in the official MCP registry as `com.part107mocktest/part107-practice`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get FAA Part 107 Sample Questions & Exam Blueprint** (`travel.part107_practice_get_part107_sample_questions.get`): Return the FAA Part 107 ACS exam blueprint (60-question topic weights, 70% pass score, 120-minute limit) and a deterministic selection of free sample practice questions without exposing answer keys. Call grade_part107_answers to score responses.
