<img src="assets/logo.svg" alt="Noz" width="76">

# Noz Coding Agentic

[![Version 0.3.0](https://img.shields.io/badge/version-0.3.0-545bcf)](CHANGELOG.md)
[![Apache 2.0](https://img.shields.io/badge/license-Apache_2.0-22688a)](LICENSE)

Noz gives your coding assistant five ways to work on a repository. Ask it to explain a code path, plan a change, investigate a failure, implement a patch, or coordinate a larger task. Each skill tells the assistant what evidence to collect and when to stop.

**Claude Code · Codex · Antigravity · Cursor**

[Install](#installation) · [Choose a skill](#choose-a-skill) · [How it works](#how-it-works) · [Examples](docs/examples.md) · [Troubleshooting](docs/troubleshooting.md) · [FAQ](docs/faq.md)

## Try a read-only task

Suppose a customer retries a checkout after a timeout. Before changing the payment handler, you want to know whether the retry could create a second order.

After [installation](docs/installation.md), open the project in your coding app. Start a new chat and select `noz-ask`. Give it this request.

> Trace a checkout retry from the UI to the database. Where does the app check for a duplicate order? Cite the files and functions. If you cannot find a check, tell me what you inspected. Do not edit files.

Compare the answer with the cited code. A check in the UI alone cannot establish what happens when two requests reach the server. If the answer leaves that question open, use `noz-debug` to investigate it before requesting a patch.

## Installation

Choose one method per workspace. Installing both can create duplicate entries.

**Plugin**. Download the plugin ZIP from a release when available, or use a local copy of this repository. Extract the ZIP first. Choose the folder that contains `plugin.json`. Your coding app loads the five skills. The plugin itself needs no Node.js installation, separate AI account, or Zoo Code extension.

| App | Install from a local folder | Local checks for 0.3.0 |
| --- | --- | --- |
| [Claude Code](docs/installation.md#claude-code) | Add the folder as a marketplace, then install `noz-coding-agentic@noz`. | CLI installed five skills |
| [Codex](docs/installation.md#codex) | Add the marketplace and select the Noz plugin. | CLI installed five skills |
| [Antigravity](docs/installation.md#antigravity) | Install the plugin directory with the Antigravity CLI. | CLI listed five enabled skills |
| [Cursor](docs/installation.md#cursor) | Import the folder from disk if your version permits it. | Package structure checked. App loading untested |

**Project installer**. Choose this when you want files under version control in a specific workspace or worker profiles for Claude Code and Codex. Use the full repository with Node.js 20 or later. From the Noz repository root, replace the example path with an existing project directory.

```sh
node scripts/manage.mjs install all "/path/to/project" --workers
```

The installer checks for conflicting files before writing. It creates three skill directories because Codex and Antigravity share one. Omit `--workers` for skills alone.

[GitHub and local installation, Windows commands, updates and removal](docs/installation.md)

## Choose a skill

![Five skills and their expected results, from a source trace to a coordinated report](assets/agent-roles.svg)

| Skill | Use it when | What to check |
| --- | --- | --- |
| [noz-ask](skills/noz-ask/SKILL.md) | You need to understand existing behavior. | Can you follow the cited code? |
| [noz-architect](skills/noz-architect/SKILL.md) | You need a design before editing. | Does the plan cover existing clients and rollback? |
| [noz-debug](skills/noz-debug/SKILL.md) | You have a failure to explain. | Does the evidence support the diagnosis? |
| [noz-code](skills/noz-code/SKILL.md) | You have a concrete change to make. | Did the patch pass the relevant tests? |
| [noz-orchestrator](skills/noz-orchestrator/SKILL.md) | A task crosses several areas. | Who changed each file, and did the pieces work together? |

Start with one skill. For a bug, `investigate` asks for a diagnosis. Use `fix` when you want the assistant to change code and verify the repair. The debug worker has write access. Set a read-only sandbox in your app when you need a technical restriction.

[Role permissions](docs/skills.md) · [Five worked examples](docs/examples.md)

## How it works

![The coding app combines your request with Noz instructions and uses its own tools to inspect the project](assets/architecture.svg)

Your app supplies the model, context window, tools and permissions. When the app loads a skill, the model reads its instructions and follows links to relevant rules and report templates. Noz runs no background service.

For example, the debug skill asks the assistant to compare a failing case with a working one. If it cannot reproduce the issue, the report should explain what evidence is missing. Once you authorize a repair, the assistant should demonstrate the failure before the change and rerun the same check afterward.

![Debugging starts with evidence. A repair and regression test follow only when the user authorizes a fix](assets/debug-workflow.svg)

### When to delegate

Use the orchestrator when the work has separate deliverables. For an API migration, one worker can trace existing consumers while another reviews the proposed contract. Both need the same agreed contract before editing clients.

![The orchestrator selects permitted workers or runs roles in sequence, then checks their results](assets/orchestration.svg)

The host must support delegation and the user must allow it. Otherwise, one assistant follows the steps in order. The plugin supplies role instructions. The project installer can add four worker profiles per supported app.

[Architecture](docs/architecture.md) · [Handoffs and file ownership](docs/orchestration.md)

## Safety and verification

Review changes before merging. Check your app's model provider, external tools and workspace permissions before opening private code. Skill instructions alone cannot enforce access controls. See the [security policy](SECURITY.md).

The installer tests cover four targets, combined installation, conflict handling and removal. The [evaluation guide](docs/evaluation.md) separates those checks from live model behavior. The ten evaluation cases are test inputs. We have no benchmark results for accuracy, speed or token use.

## What still needs testing

The next checks are a live Cursor import, worker handoffs in desktop sessions and an evaluation against the same tasks without Noz. See [the test plan](docs/evaluation.md) for the evidence each check needs.

## Project and attribution

[Nozzlemore](https://github.com/Nozzlemore) maintains Noz Coding Agentic. Nozzlemore plans to connect the project with the Ajiwalab GitHub organization. That affiliation is still in preparation.

![Ajiwalab. Where ideas get tested. An AI lab studio. Experiments that ship.](assets/banner.png)

Noz adapts role definitions and workflows from Zoo Code, which grew out of Roo Code. See the [source notes](ATTRIBUTION.md) and [Apache License 2.0](LICENSE).

[Contribute](CONTRIBUTING.md) · [Release history](CHANGELOG.md) · [Report a security issue](SECURITY.md)
