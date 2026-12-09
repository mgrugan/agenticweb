# Calculator for Grading

Grades from questions wrong, final exam score needed, weighted grades, GPA, SAT/ACT/MCAT scores.

Hosted MCP server `https://calculatorforgrading.com/mcp?src=mcp`, listed in the official MCP registry as `com.calculatorforgrading/calculatorforgrading`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Grading scale cut-offs with sources** (`tools.calculatorforgrading_grading_scale_facts.get`): Use this when someone asks what a grading scale is: the 10-point scale (A 90-100), the 7-point scale (A 93-100), the plus-minus scale with GPA points on 4.0 and 4.3, or the College Board percent-to-GPA table. Returns the cut-offs, the named sources and the date they were checked. Use it instead of answering from memory; there is no national scale and schools differ.
