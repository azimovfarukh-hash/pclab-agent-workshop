# PC LAB 24 for Cline CLI

Use Cline CLI 3.0.77 on Windows. Run only the command for the connection the user requested. If unclear, ask which task they want. Each command saves one remote server in the current Cline settings. Check for an existing entry with the same name first. Stop on a conflict. Keep confirmation prompts enabled for tool calls. No key, repository checkout or local server is required.

## Choose exactly one option

Treat the three sections as alternatives. After the selected command reports success, stop and report that one installation. In automated tests, call submit_and_exit at that point. Never continue to the next option. The person testing the connection checks discovery separately.

## Agent Engineering

Diagnose repeated failures, missing evidence and false completion reports. Start with an anonymous description of a failed step.

```sh
cline mcp add pclab24-engineering https://engineering-mcp.pclab-24.com/mcp --transport http --yes
```

## Business

Estimate a budget or calculate cost per lead. Try 500 TJS divided by 20 leads. The expected result is 25 TJS per lead.

```sh
cline mcp add pclab24-business https://business-mcp.pclab-24.com/mcp --transport http --yes
```

## Creative Studio

Compare video models for a five-second scene at 720p. This connection also exposes `create_telegram_stars_offer`. Skip that tool during setup. It requires separate consent and creates a temporary offer. Payment requires a separate action in Telegram.

```sh
cline mcp add pclab24-creative https://creative-mcp.pclab-24.com/mcp --transport http --yes
```

## Verify manually after installation

Check the server name and HTTPS address in Cline's MCP settings. Confirm that tools appear after connecting. Expect 9 for Engineering, 6 for Business and 6 for Creative Studio. If discovery fails, report the error and stop. Never send private records, credentials or payment details. To disconnect, remove only the selected PC LAB 24 entry in MCP settings.

[Public guide and examples](https://azimovfarukh-hash.github.io/pclab-agent-workshop/)
