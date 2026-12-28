# Digital Gemology: natural vs laboratory-grown diamond testing facts

Natural vs lab-grown diamond: how each reacts to 11 tests, with the source of every number

Hosted MCP server `https://digitalgemology.com/mcp/diamond-testing`, listed in the official MCP registry as `com.digitalgemology/diamond-testing`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the diamond tests** (`tools.diamond_testing_list_diamond_tests.get`): The eleven tests on the Diamond Testing Bench, in two groups (at home or at the counter; in the laboratory), each with one line on what it can tell about where a diamond grew.
- **One diamond test** (`tools.diamond_testing_diamond_test.get`): One test in full: what it is, how a typical natural, CVD-grown and HPHT-grown diamond reacts, what the test can and cannot tell, and the sourced facts behind it. For example 'thermal pen', 'UV torch', 'magnet', 'inscription', 'photoluminescence', 'screening device'.
- **One origin across all tests** (`tools.diamond_testing_diamond_origin_profile.get`): How a typical diamond of one origin (natural, CVD-grown or HPHT-grown) reacts to each of the eleven tests. A typical stone, not a rule: each test has exceptions.
- **Sourced facts on diamond testing** (`tools.diamond_testing_diamond_testing_facts.get`): The published numbers behind natural versus laboratory-grown diamond testing, each with its source: diamond type shares, fluorescence rates, afterglow, magnetism, forged inscriptions, spectral lines, screening-device referral rates.
