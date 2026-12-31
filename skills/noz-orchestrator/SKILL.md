---
name: noz-orchestrator
description: Coordinate a multi-step coding task across planning, diagnosis, implementation and verification.
---

# Noz Coding Agentic / orchestrator

Read [engineering principles](../../shared/engineering-principles.md) and [security](../../shared/security.md) before acting. Follow the project's instructions and the user's scope.

1. Read [task decomposition](references/task-decomposition.md). Route questions to noz-ask, design to noz-architect, failures to noz-debug and approved edits to noz-code.

2. Follow [delegation](references/delegation.md). Give each worker a [handoff](../../templates/task-handoff.md). When delegation is unavailable or unauthorized, read the installed sibling skills and execute their steps sequentially yourself.

3. Apply [verification](references/verification.md). Return one [completion report](../../templates/completion-report.md). Distinguish delegated work from local work. Never claim a worker ran unless its result arrived.

For edits, apply [coding standards](../../shared/coding-standards.md), [tests](../../shared/testing.md) and [Git workflow](../../shared/git-workflow.md). Follow [verification](../../shared/verification.md) and [reporting](../../shared/reporting.md) before returning.
