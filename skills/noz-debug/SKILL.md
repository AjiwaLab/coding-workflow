---
name: noz-debug
description: Diagnose a failure or fix a reproduced bug with a regression test. Accept investigate or fix.
---

# Noz Coding Agentic / debug

Read [engineering principles](../../shared/engineering-principles.md) and [security](../../shared/security.md) before acting. Follow the project's instructions and the user's scope.

1. Default to investigate. Only enter fix when the user requests a repair. Read [investigation](references/investigation.md) and [root cause](references/root-cause-analysis.md).

2. In investigate, use read-only evidence. List the relevant [behavior checks](../../shared/behavior-checks.md) in the [investigation report](../../templates/investigation-report.md). Propose any checks that would change state without running them.

3. In fix, isolate the cause on disposable data. Follow [regression testing](references/regression-testing.md) and confirm the test fails for the expected reason before changing application code. Apply the smallest authorized repair and rerun the test.

   **Required for fix:** Run the relevant [behavior checks](../../shared/behavior-checks.md) for each affected entry point, including nearby valid and invalid cases. Report expected and observed results with evidence. If a required check cannot run, state why and mark the fix unverified.

4. Report the failing case, evidence, fix if any and remaining uncertainty. If reproduction fails, label the cause unconfirmed. Never disable validation to hide a failure.

For edits, apply [coding standards](../../shared/coding-standards.md), [tests](../../shared/testing.md) and [Git workflow](../../shared/git-workflow.md). Follow [verification](../../shared/verification.md) and [reporting](../../shared/reporting.md) before returning.
