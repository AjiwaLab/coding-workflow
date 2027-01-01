# Architecture

![The app reads Noz instructions and accesses the project through its own tools](../assets/architecture.svg)

The host application decides which skill to load, how much context to send to the model and which tools the model can use. A skill supplies instructions for a particular task. Noz has no separate model server, database or persistent task queue.

## Follow one request

1. You select a role or the host matches a request to a skill description.
2. The host makes the role's SKILL.md available. The instructions point to supporting files for that task.
3. The assistant reads the relevant project guidance and source files. Its tools still operate under the host's permissions.
4. The assistant checks the result against the request and returns evidence. A report template suggests the fields to include.

For a failed save, the debug instructions point to [investigation](../skills/noz-debug/references/investigation.md) and [root cause analysis](../skills/noz-debug/references/root-cause-analysis.md). The [investigation report](../templates/investigation-report.md) keeps observations separate from a proposed repair.

## Repository map

| Path | Purpose |
| --- | --- |
| `plugin.json` | Portable Agent Plugins manifest |
| `.claude-plugin/`, `.codex-plugin/`, `.cursor-plugin/` | Host manifests and the Claude marketplace catalog |
| `.agents/plugins/` | Codex marketplace catalog |
| `skills/` | Five role definitions and role-specific references |
| `shared/` | Common rules for engineering, code, Git, security, testing, [behavior checks](../shared/behavior-checks.md), verification and reporting |
| `templates/` | Planning, investigation, handoff and completion forms |
| `integrations/` | Host notes and optional worker profiles |
| `scripts/` | Install, uninstall and package checks in the full source tree |
| `evals/` | Ten manual evaluation cases |
| `docs/`, `assets/` | Guides and diagrams |
| `.github/workflows/` | Source checks and ZIP packaging on GitHub |

## Why the files differ after installation

The plugin keeps one copy of shared rules and templates at its root. Project installation copies those files into each skill and rewrites the relative links. Each copy can then resolve its own references. Editing an installed copy does not update the source.

Noz asks the model to preserve existing work and run appropriate checks. A template cannot execute a test, enforce a sandbox or grant access to an external tool. See [security boundaries](../SECURITY.md).
