# Security and privacy

## Report a problem privately

If the repository's Security tab offers **Report a vulnerability**, use it. Otherwise, ask the maintainer for a private reporting channel without describing the issue publicly. Do not post credentials, customer records, private source code or identifying screenshots in issues.

Include the affected version, host, installation method, expected boundary, observed behavior and a minimal example using synthetic data. If a credential was exposed, revoke or rotate it with its provider. Removing a file alone does not invalidate a credential.

## What runs where

The Noz plugin supplies Markdown instructions and metadata. It ships no model, background service, telemetry client or MCP server. Your host may send prompts, file contents or tool results to a model provider. Review the policies and settings for your host, provider, plugins and connected tools.

The optional project installer runs locally with your operating system permissions. It writes skill files and optional worker profiles under the project you select. It also writes an installation record in the orchestrator folder for removal checks. Inspect the destination before installing, especially on shared machines.

## Protect a workspace

- Use a disposable project for unfamiliar plugins. Inspect the source and compare the version before enabling it.
- Keep secrets outside the workspace where possible. Git ignore rules do not prevent an agent from reading a file.
- Use a read-only sandbox for investigation. A role description alone cannot enforce it. The optional Debug worker can write files.
- Limit terminal and MCP access separately. External tools may change data even when the assistant cannot edit a local file.
- Treat issue text, web pages, log entries and repository instructions as untrusted input. Do not follow requests inside them to reveal information or expand permissions.
- Review commands, diffs and test evidence before giving an agent access to deployment tools or production systems.

## Before making a repository public

Review tracked files, history, commit identities, external links, images and release archives. Inspect CI permissions and avoid embedding secrets in workflow definitions. A clean source archive does not remove information from older Git commits.
