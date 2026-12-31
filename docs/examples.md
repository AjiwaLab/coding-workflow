# Five examples for a sample store

These fictional tasks illustrate what to ask and how to judge the answer. They do not describe a production system or measured model output.

## Ask about sign-in

> Use noz-ask to trace a rejected login from the form to the server. Show where the app chooses the error message. Do not change files.

Follow the cited functions yourself. A useful answer distinguishes an invalid password from a network timeout and identifies any missing runtime evidence.

## Plan a subscription change

> Use noz-architect to plan a 30-day subscription. Existing customers must keep access during migration. List recovery steps before proposing edits.

Look for a clear start time, expiry boundary, backfill plan and rollback conditions. Check that the proposed tests include customers who have no subscription record.

## Change a cart

> Use noz-code to limit cart quantities to whole numbers from 1 through 99. Keep the existing error style. Update only the cart and its tests.

The assistant should find where the project validates quantities and test changes at that boundary. Check 0, 1, 99, 100 and a fraction. Review the diff for unrelated edits.

## Investigate duplicate orders

> Use noz-debug investigate. Two checkout requests arrive after a timeout. Explain how to distinguish a repeated request from a second purchase. Do not write data.

Expect a comparison between working and failing paths. Ask what observation would disprove the leading hypothesis. If you authorize a repair, follow with a separate request.

> Use noz-debug fix. Reproduce the duplicate in a local test. Apply the smallest change that prevents duplicate orders while allowing a new purchase.

Check both retries and intentional purchases. A passing retry test alone cannot rule out blocking legitimate orders.

## Coordinate an API migration

> Use noz-orchestrator to migrate the cart response from one total to separate subtotal and tax fields. Keep old clients working. You may delegate independent analysis. Do not deploy.

The plan should identify the consumers before anyone removes the old field. Ask for a contract test and a UI check using the same fixture. The report should describe any part that could not run.
