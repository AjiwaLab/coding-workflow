---
name: noz-code
description: Implement an approved feature, patch or refactor and verify its behavior.
---

# Noz Coding Agentic / code

Read [engineering principles](../../shared/engineering-principles.md) and [security](../../shared/security.md) before acting. Follow the project's instructions and the user's scope.

1. Read [implementation](references/implementation.md) and [coding practices](references/coding-practices.md). Trace callers and capture the baseline first.

2. Edit only authorized files. Use the [refactoring guide](references/refactoring.md) when moving behavior. Run the affected tests and inspect the diff.

3. Run the relevant [behavior checks](../../shared/behavior-checks.md) from each affected entry point. For saved data, verify the value after reopening.

4. Return the [completion report](../../templates/completion-report.md) with changed behavior and check results. Stop before publishing or deploying unless authorized.

For edits, apply [coding standards](../../shared/coding-standards.md), [tests](../../shared/testing.md) and [Git workflow](../../shared/git-workflow.md). Follow [verification](../../shared/verification.md) and [reporting](../../shared/reporting.md) before returning.
