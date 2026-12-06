# PetSilence

Classroom noise levels, setup steps, free vs Pro, and mic privacy for the PetSilence monitor.

Hosted MCP server `https://petsilence.com/mcp`, listed in the official MCP registry as `com.petsilence/noise`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Explain PetSilence noise levels** (`tools.noise_explain_noise_levels.get`): Explains how the PetSilence classroom noise monitor decides Quiet, Chatter and Too loud: its 0–100 relative sound scale, the thresholds for Silent Zone, Whisper Zone and Partner Talk, how calibration sets them, and what "too loud" means (and what it does to the focus timer). Optionally computes the thresholds for a mode and a calibrated room baseline. It cannot measure a room.
- **Set up PetSilence for a class or quiet room** (`tools.noise_classroom_setup_steps.get`): Step-by-step setup of the free PetSilence noise monitor for an activity (silent reading, a test, a library or quiet room, partner work, group work): which sound mode to choose, how to calibrate, which focus goal and star reward to use, and a link to the app and the matching teacher guide.
- **PetSilence free vs Classroom Pro** (`tools.noise_free_vs_pro.get`): What is free in PetSilence and what Classroom Pro adds, with the real prices: school-year pass, lifetime, and a whole-school invoice. Includes refund and payment facts and a link to the Pro page.
- **PetSilence microphone and data privacy** (`tools.noise_microphone_privacy.get`): Facts about how PetSilence uses the microphone and what it does and does not collect: on-device loudness only, no recording or upload, no student accounts, and which optional data (emails, farm backup, analytics) exists. For teachers, schools and IT reviewers.
