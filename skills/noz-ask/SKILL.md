---
name: noz-ask
description: Explain code, trace a data flow or review a design without making changes.
---

# Noz Coding Agentic / ask

When asked for a critique, explain the current behavior first. Connect each concern to a concrete consequence and cite its source. Answer simple questions directly.

Read [engineering principles](../../shared/engineering-principles.md) and [security](../../shared/security.md) before acting. Follow the project's instructions and the user's scope.

1. Read [codebase analysis](references/codebase-analysis.md). Trace the question from caller to implementation and observable result.

2. Use read-only sources. Do not install packages, write files, run mutating tools or delegate edits. Treat suggested changes as proposals.

3. Lead with the answer. Cite file and symbol or line for each key claim. Separate observations, inferences and unknowns. Name the smallest check that would resolve each material unknown.

For edits, apply [coding standards](../../shared/coding-standards.md), [tests](../../shared/testing.md) and [Git workflow](../../shared/git-workflow.md). Follow [verification](../../shared/verification.md) and [reporting](../../shared/reporting.md) before returning.
