# Troubleshooting

## The plugin does not appear

Check the folder level. The plugin root must contain `plugin.json` and `skills/`. If a download contains another ZIP, extract the inner archive. Confirm that your desktop app and CLI use the same account and profile. Reload the workspace. Check organization policies before trying a different installation method.

## The marketplace cannot be added

Check whether the GitHub repository exists and your account can read it. For a fork, use the fork's owner and repository name. Check whether another catalog already uses the name `noz`. Keep unrelated catalogs intact. A local installation can help isolate a network problem.

## A skill is missing or appears twice

Check the active project root. Claude Code adds a plugin namespace to skill names. Project installations use the short name. If the picker lists duplicates, check for both a plugin and a project installation. Codex and Antigravity use the same project directory. Some Cursor versions also discover that directory.

## Installation stops

| Message | What to inspect |
| --- | --- |
| Already exists | Inspect the destination. Remove an older Noz install with its matching installer, or install only missing targets. |
| Unsafe directory | The installer found a file, symlink or junction in the destination path. Choose a regular directory. |
| Permission denied | Check ownership and workspace access. Avoid granting administrator rights to fix a path error. |
| Usage | Check the target spelling. Only codex, claude and all accept the workers option. |
| Missing file or module | Check that you have the full repository and that the terminal is at its root. |

## The orchestrator works alone

The plugin ships skills. Only the project installer adds the optional worker profiles. Check host support, project trust and permission to delegate. Sequential execution is expected when a prerequisite is missing.

## Uninstall refuses to continue

Use the same target, installer version and options. Back up changes before comparing installed files with originals. Restore missing originals only after reviewing them. Preserve extra personal files. For plugin installs, use the application manager instead.

For unresolved issues, include a minimal example, platform version and sanitized error message. Follow the [security policy](../SECURITY.md) for sensitive reports.
