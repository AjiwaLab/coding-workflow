# Choosing a skill

![Five roles and their expected outputs](../assets/agent-roles.svg)

The table describes the instructions each role receives. Host settings determine technical access.

| Role | Expected actions | Stop condition |
| --- | --- | --- |
| [Ask](../skills/noz-ask/SKILL.md) | Read source and explain what it shows. | Stop before edits, installs or commands that change state. |
| [Architect](../skills/noz-architect/SKILL.md) | Compare feasible designs, map dependencies and plan checks. | Only write a requested Markdown plan when the host permits it. |
| [Debug](../skills/noz-debug/SKILL.md) | Investigate by default. Repair only on an explicit fix request. | Report uncertainty when the evidence cannot establish a cause. |
| [Code](../skills/noz-code/SKILL.md) | Edit authorized files and run relevant checks. | Stop before publication or deployment without permission. |
| [Orchestrator](../skills/noz-orchestrator/SKILL.md) | Assign scopes, review evidence and combine results. | Report unresolved dependencies or missing verification. |

## Investigate or fix

![Compare cases, report uncertainty and test an authorized fix](../assets/debug-workflow.svg)

Use **investigate** when you want a report first. If reproducing a failure writes data, the agent should describe the reproduction and wait for permission. Use **fix** when you want a repair within an agreed scope. Ask for a test that fails before the change and passes afterward.

## Worker permissions

The optional Codex profiles set Ask and Architect to read-only. Code and Debug use workspace write access. Claude Code profiles give Ask and Architect Read, Grep and Glob. Code and Debug also have Edit, Write and Bash.

These settings apply to the optional workers. A direct skill runs with the active host's tools. Restrict external tools separately. In particular, the debug worker can write even when its instructions say to investigate only.

[Examples](examples.md) · [Delegation](orchestration.md)
