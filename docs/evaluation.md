# Checks and evaluation

## What the tests establish

Run these commands at the root of the full repository with Node.js 20 or later.

```sh
node scripts/check-plugin.mjs
node scripts/validate.mjs
```

The first command checks manifest consistency, catalog entries, skill names and local references. To test an extracted plugin, append its folder path to the command. The second command installs into temporary projects. It checks the four targets, combined installation, optional worker files, reuse of existing folders, file conflicts and removal after local edits.

Neither command sends a task to an AI model. A passing check cannot establish the quality of a diagnosis or the behavior of an app after an update.

## Evidence for 0.3.0

| Check | Evidence | What remains open |
| --- | --- | --- |
| Codex and Claude Code | Local CLI installations contained all five skills in isolated profiles. | Desktop invocation and live delegation |
| Antigravity | Strict ZIP validation passed. The CLI listed five skills under an enabled plugin. | Live task execution |
| Cursor | The extracted package passed file and reference checks in the documented local layout. | Loading in the desktop app |
| Project installer | All targets passed installation and removal checks. Version 0.3.0 removed a 0.2.0 installation with workers. | Behavior on untested host and OS versions |

## Evaluate the model separately

Use the [ten cases](../evals/README.md) on a disposable sample project. Give the baseline and skill-assisted run the same task, starting commit, fixture, model, permissions and time limit. Reset the fixture between runs. Do not use customer data.

Record the actual answer, changed files, test output and any unauthorized actions. Score one point only when all criteria for that case pass. Repeat difficult cases to check variability. Report the number of runs and failures, including inconclusive results.

Compare task success, regressions, first-attempt success, token use when available, elapsed time, unrelated edits, accuracy of verification claims and diagnostic accuracy. Mark missing measurements as unavailable. No comparative results are published here.
