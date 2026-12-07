# IS117 review evidence

This record keeps the checkpoint work with the storefront source. The detailed **Review 2 Plan** is on the [existing project Plan page](https://ors2222.github.io/tshirt-competitive-landscape/project-plan/#review-2--storefront-and-demo-checkout-plan), with a [source copy](https://github.com/ors2222/tshirt-competitive-landscape/blob/main/docs/project-plan.md#review-2--storefront-and-demo-checkout-plan).

## Project links

- [Version A — postmodernist-leaning storefront](https://ors2222.github.io/is117-brand-studio/)
- [Version B — modernist-leaning storefront](https://ors2222.github.io/is117-brand-studio/version-b.html) (available after the Version B change deploys)
- [Repository](https://github.com/ors2222/is117-brand-studio)
- [Review 2 issue #4](https://github.com/ors2222/is117-brand-studio/issues/4)
- [Review 2 Plan](https://ors2222.github.io/tshirt-competitive-landscape/project-plan/#review-2--storefront-and-demo-checkout-plan)

## Review 2 — Plan

The linked Plan records the creative-wearer shopper hypothesis, Blank Theory's promise and Creator character, comparison of modernist and postmodernist directions, and why the project keeps its HTML/CSS/JavaScript tools. It includes five user stories and acceptance checks, maps reusable page pieces and changing store data to the React documentary's component/state idea, and explains JavaScript plus localStorage order persistence. It covers fake-data checkout, privacy, keyboard and phone checks, one metric to consider, and two honest AI-drafted persuasion possibilities that the learner must approve or revise. It labels the classmate test and learner's own keyboard/phone observations as pending.

## Review 3 — Build A/B

Version A is the original postmodernist-leaning store; Version B uses a modernist-leaning visual treatment. They share the same shirt, copy, size choices, price, JavaScript, demo checkout, and browser-local order history. The compare links let a shopper switch stores. Both are fictional classroom demonstrations, not real shopping systems.

The same-purchase check is size M, quantity 2, total $56.00. In each version, try an invalid ZIP, then complete checkout using made-up details. Reload in the same browser profile and verify the same order reference and total in Order History. Record each actual reference after testing; do not enter real personal information. GitHub Actions runs the automated formatting, lint, server, and Chromium checks.

**Current manual evidence:** A Codex-performed Version A smoke check previously rejected an invalid ZIP and found reference `BT-DEMO-MXCLQVKX-DBFEBB9C` and **$56.00** after reload. This is an automated-agent check, not a peer test. Version B's live persistence check and the same-purchase comparison still need to be recorded after it deploys.

## Review 4 — Improve with a classmate (pending)

No real classmate has tested the published store yet; issue #4 has no peer comments. The cart drawer was implemented from the learner's own request, so it is not described as a peer-informed improvement. Ask a classmate to explain the offer, select a size and quantity, place a fake-data order, and find the same reference and total after reloading—without coaching. Record where they hesitate, make one meaningful change based on that observation, then have the same person retry. Keep issue #4 open until the real feedback, issue-linked change, and retry are recorded.

## Final demo notes

Show both versions, explain the audience hypothesis and one competitor-informed design choice, and demonstrate size, quantity, total, fake order, reload, and order history in the same browser. Then show the actual peer observation, meaningful change, and retry when those occur. State the limits: the chart/product fit are not verified; checkout has no account, server, payment, real order, or shipment; clearing browser storage deletes the local demo history. Explain your actual checks and AI assistance.

**Evidence boundary:** automated checks and the Codex smoke test do not replace a real classmate review or the learner's own phone and keyboard observations.
