# Coordinating work

![An orchestrator can delegate independent tasks or run the same steps in sequence](../assets/orchestration.svg)

Use `noz-orchestrator` when the outcome depends on multiple pieces of work. A one-file fix usually needs only `noz-debug` or `noz-code`.

## Example handoff

> Plan the change from a single shipping address to multiple addresses. You may delegate read-only analysis. Do not edit files. Identify old clients that still expect one address.

The coordinator can give Ask the task of finding API consumers. Architect can independently inspect storage constraints. Neither needs to write to the repository. The coordinator compares both reports before recommending a data format.

| Decision | What the coordinator records |
| --- | --- |
| Scope | The requested result, excluded changes and evidence already available |
| Ownership | One owner per editable file, plus the files each reader may inspect |
| Dependencies | Which decisions must settle before another task can start |
| Handoff | Inputs, permissions, stop condition and acceptance checks |
| Verification | Changed paths, test output, contradictions and unresolved questions |

## Parallel and sequential work

A worker is a separate agent session managed by the host. A skill describes a role. Loading a role does not create a worker.

The coordinator may delegate only when both the user and host permit it. Keep independent reads separate. Agree on a shared contract before changing both sides of an interface. If two workers need the same file, finish one edit and review it before starting the next.

Without worker support, the same assistant follows the relevant skills in sequence. The final report should identify which tasks ran locally, which workers returned results and which checks remain open. Never infer that a worker completed a task from a dispatch message.

[Task handoff form](../templates/task-handoff.md) · [Completion report](../templates/completion-report.md)
