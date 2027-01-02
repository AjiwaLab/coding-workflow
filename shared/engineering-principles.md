# Engineering principles

Confirm the desired outcome and its acceptance check. Inspect the owning code, callers and project guidance. Prefer existing patterns and the smallest complete change. Avoid unrelated cleanup. If constraints conflict, name the conflict before acting.

State assumptions that could change the result. Ask for clarification when two plausible readings lead to incompatible behavior. For each substantial change, name a concrete input and expected outcome before editing. Check that each changed line serves the request.

Start with a small, reproducible case. Before optimizing, compare the result against a trusted reference on the same input. If there is no reference, document the invariant you tested. Measure performance separately from correctness.

Use persistent project notes only when authorized. Recheck past decisions against current code before relying on them. Keep secrets and private examples out of notes.
