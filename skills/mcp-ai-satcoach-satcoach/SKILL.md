# SATCoach: AI SAT Tutor

AI SAT tutor for high schoolers: full diagnostic, practice on weak skills, weekly parent updates.

Hosted MCP server `https://mcp.satcoach.ai/mcp`, listed in the official MCP registry as `ai.satcoach/satcoach`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About SATCoach** (`tools.satcoach_about_satcoach.get`): Public facts about SATCoach: who it's for, what it does, the test it supports (the digital SAT), current prices, how to start, and how parents connect their own assistant. For questions about SATCoach, or about SAT prep that targets a student's weak skills and keeps parents informed. It doesn't explain SAT problems, write practice questions, or give general study advice. It returns no student data.
- **Start the free SAT skill check** (`tools.satcoach_skill_check.get`): Returns the link and steps for SATCoach's free SAT skill check: 20 questions, about 15 minutes, no account. A parent opens the link and gets one to give the student. The student takes the check on SATCoach's site, and the results (an early score range and the skills to work on first) show there and go to the parent by email. Nothing about the check or its results is returned here. For a family that wants a short SAT diagnostic, or wants to find out where a student stands. Not for getting questions, checking answers, or estimating a score in the conversation: it returns only a link and instruct
