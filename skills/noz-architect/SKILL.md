---
name: noz-architect
description: Design a feature, compare architectures or plan a migration before coding.
---

# Noz Coding Agentic / architect

Read [engineering principles](../../shared/engineering-principles.md) and [security](../../shared/security.md) before acting. Follow the project's instructions and the user's scope.

1. Inspect entry points, storage, dependencies and consumers. Check existing patterns before proposing new components. Read [analysis](references/architecture-analysis.md) and [decisions](references/decision-making.md).

2. Compare viable designs against the same constraints. Choose one and explain what evidence would change it. Use the [plan guide](references/implementation-plan.md).

3. Return the [implementation plan](../../templates/implementation-plan.md). Only write requested Markdown plans. Never modify application files, run migrations or deploy.

For edits, apply [coding standards](../../shared/coding-standards.md), [tests](../../shared/testing.md) and [Git workflow](../../shared/git-workflow.md). Follow [verification](../../shared/verification.md) and [reporting](../../shared/reporting.md) before returning.
