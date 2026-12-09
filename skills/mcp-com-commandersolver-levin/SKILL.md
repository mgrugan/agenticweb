# Levin

Certified answers for slow CBMC and Kani checks. Try it: call levin_try, nothing to install.

Hosted MCP server `https://mcp.commandersolver.com/mcp`, listed in the official MCP registry as `com.commandersolver/levin`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Try Levin now, nothing to install** (`tools.levin_levin_try.get`): Run one real verification check on Levin now, with nothing to install: a billing refactor must give the same totals as the original for every 7-bit price, quantity and extra (CBMC's formula of it, built in). Returns Levin's certified answer, the time, how many pieces it was split into and the job id. Takes about 10 seconds.
- **Watch Levin find a planted bug** (`tools.levin_levin_bug_hunt.get`): See Levin catch a bug, with nothing to install and nothing of yours sent: a C billing function of Levin's own with one planted bug is checked, and Levin returns the exact failing input (checked a second way). `version` is "buggy" (default) or "fixed": call "buggy" first, explain the counterexample and the fix to the user, then call "fixed" to see the same rule proven for every input.
- **Set up Levin for your checker** (`tools.levin_levin_setup.get`): How to send this machine's slow verification checks to Levin: the steps and the commands to run. `checker` is "cbmc" (C, C++), "jbmc" (Java) or "kani" (Rust). Only the numbered SAT formula leaves the machine.
