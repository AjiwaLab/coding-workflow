# Verify the affected behavior

Identify the entry points the change can affect. A form may submit through a button and a keyboard shortcut. An API may serve several clients. Select checks that match the project's contract. Use a disposable fixture and reset it between cases.

For example, start with a saved name of North and an editable draft of South.

| Path | What to verify |
| --- | --- |
| Save | Submit the draft through each affected entry point. Check the displayed result and read the stored value independently. |
| Reopen | Reload or start a fresh session. Confirm that the saved value is South. |
| Cancel | Discard the draft and reopen. The original name should still be North. |
| Failure | Simulate a rejected write in a test. Check the error, draft recovery and stored value against the contract. |
| Empty input | Check the specified empty state or validation message and whether a write should occur. |

Respect the active role's permissions. In read-only investigations, use existing evidence and describe any state-changing test as proposed.

For each relevant path, report the expected and observed outcome with a test name, sanitized assertion or other direct evidence. Label simulations. Record skipped paths and why. A success notification alone cannot prove persistence.
