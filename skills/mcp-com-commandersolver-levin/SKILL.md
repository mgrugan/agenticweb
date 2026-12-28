# Levin

Certified answers for slow CBMC and Kani checks. Try it: call levin_try, nothing to install.

Hosted MCP server `https://mcp.commandersolver.com/mcp`, listed in the official MCP registry as `com.commandersolver/levin`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Try Levin now, nothing to install** (`tools.levin_levin_try.get`): A bounded model checking demo with nothing to install: Levin answers a real built-in CBMC check (a billing refactor must give the same totals as the original for every 7-bit price, quantity and extra), splitting its SAT formula into pieces and checking every piece's proof. Returns the certified answer, the time, the number of pieces and the job id. Takes 20 to 40 seconds.
- **Watch Levin find a planted bug** (`tools.levin_levin_bug_hunt.get`): A CBMC bug-finding demo with nothing to install and nothing of yours sent: Levin checks a C billing function of its own with one planted bug and returns the counterexample, the exact failing input (checked a second way). `version` is "buggy" (default) or "fixed": call "buggy" first, explain the counterexample and the fix to the user, then call "fixed" to see the same rule proven for every input.
- **Write a first harness** (`tools.levin_levin_harness_guide.get`): Write a first CBMC, JBMC or Kani proof harness for code that has none: what to check first, a starter bounded model checking harness that runs as written on an example, how to turn a unit test into a proof, and how to choose bounds. `checker` is "cbmc" (C, C++), "jbmc" (Java) or "kani" (Rust). Reads nothing from your machine.
- **Set up Levin for your checker** (`tools.levin_levin_setup.get`): For a CBMC, JBMC or Kani check that is too slow on this machine (it takes too long or hits its timeout): the steps and commands to run it with Levin as its external SAT solver, which certifies every answer it gives. `checker` is "cbmc" (C, C++), "jbmc" (Java) or "kani" (Rust). Only the numbered SAT formula leaves the machine.
