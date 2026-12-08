# Humanities Helping Hands checker

121 machine-proven math facts, plus 49 real-world claims with machine-checked arithmetic

Hosted MCP server `https://humanitieshelpinghands.com/mcp`, listed in the official MCP registry as `com.humanitieshelpinghands/checker`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Look up a proven fact** (`tools.checker_lookup_fact.search`): Search the library of facts. Each line leads with the sentence label: PROVEN covers the exact statement a machine checked, REASONED a real-world claim whose arithmetic a machine checked, and every match says what is not proven. Compact by default (claim start, label, receipt link); set detail true for the full wording.
- **Check a claim** (`tools.checker_check_claim.get`): Find the claims in a text and check the ones plain code can: arithmetic, primes, unit conversions. Each claim is shown as PROVEN with holds true or false when a machine settled it, or GUESS, not checked, which never means false, with a next step. Its label field is the engine's word: PROVEN, FALSIFIED, OPEN (a famous unsolved problem such as P vs NP) or NOT CHECKED.
- **Search past P vs NP attempts** (`tools.checker_search_attempts.search`): Search the list of past attempts at P vs NP. Rows are labeled REASONED (a named source says where it broke) or GUESS: graded educated (a likely break step, no source read for it) or not weighed (open for anyone to trace). A match is a warning sign, never a verdict.
