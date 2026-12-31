---
name: noz-debug
description: Diagnose a failure or fix a reproduced bug with a regression test. Accept investigate or fix.
---

# Noz Coding Agentic / debug

Read [engineering principles](../../shared/engineering-principles.md) and [security](../../shared/security.md) before acting. Follow the project's instructions and the user's scope.

1. Default to investigate. Only enter fix when the user requests a repair. Read [investigation](references/investigation.md) and [root cause](references/root-cause-analysis.md).

2. In investigate, use read-only evidence and return an [investigation report](../../templates/investigation-report.md). In fix, first isolate the cause, apply the smallest authorized repair and follow [regression testing](references/regression-testing.md).

3. Report the failing case, evidence, fix if any and remaining uncertainty. If reproduction fails, label the cause unconfirmed. Never disable validation to hide a failure.

For edits, apply [coding standards](../../shared/coding-standards.md), [tests](../../shared/testing.md) and [Git workflow](../../shared/git-workflow.md). Follow [verification](../../shared/verification.md) and [reporting](../../shared/reporting.md) before returning.
