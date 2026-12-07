# IS117 T-shirt store project record

This record gathers the plan, both storefronts, the repository, and review evidence. The audience is a creative shopper who wants a white tee as a canvas for personal style. The Creator archetype supports the promise: **wear your point of view**.

## Review 2 — Plan

[Open the direct Plan section](https://ors2222.github.io/tshirt-competitive-landscape/plan.html#review-2--storefront-and-demo-checkout-plan) in the existing research and documentation site.

The Plan compares a graphic, expressive direction with a cleaner editorial direction; it records the chosen Creator shopper, the offer, five user stories, success checks, keyboard and phone checks, demo-only checkout privacy, and a planned measurement. It explains reusable interface pieces and changing state through this store’s product selection, cart, checkout, and saved receipt. The site is built with HTML, CSS, and JavaScript rather than React.

## Review 3 — Build A/B

- **Repository:** [ors2222/is117-brand-studio](https://github.com/ors2222/is117-brand-studio)
- **Version A:** [Postmodernist storefront](https://ors2222.github.io/is117-brand-studio/)
- **Version B:** [Modernist storefront](https://ors2222.github.io/is117-brand-studio/version-b.html)
- **Comparison and review issue:** [GitHub issue #4](https://github.com/ors2222/is117-brand-studio/issues/4)
- **Build documentation:** [Storefront update notes](https://github.com/ors2222/is117-brand-studio/blob/main/docs/storefront-update-notes.md)

Both versions use the same product, pricing, cart, checkout, and browser order-history logic. The comparison changes the visual presentation. The course instructions require two versions and the same purchase workflow; the postmodernist and modernist labels are this project’s design directions, not a professor-mandated pair.

A fake order check was completed in each version before the current receipt and palette changes: size M, quantity 2, total $56.00; an invalid ZIP was rejected; a demo order was placed; after reload, the same reference and total appeared in order history. The saved references were A: `BT-DEMO-MXCLQVKX-DBFEBB9C` and B: `BT-DEMO-MXCN4TGV-067043CC`. Only fictional checkout data was used.

[PR #7](https://github.com/ors2222/is117-brand-studio/pull/7) is merged and published; it adds the Version A welcome, itemized receipt, and restored project review record. [PR #8](https://github.com/ors2222/is117-brand-studio/pull/8) is merged and applies the researched color revision to Version B. GitHub Pages now serves the palette update.

## Review 4 — Improve

The classmate's repository review is recorded in [issue #4](https://github.com/ors2222/is117-brand-studio/issues/4). They prefer Version B's direct product path while valuing Version A's stronger brand introduction. They suggested quantity controls in the cart and making Version A's introduction optional. Their review was code-based; they could not complete an independent live checkout or observe actual shopper hesitation.

**Decision:** implement both suggestions while preserving the same product, price, checkout, and order-history logic in both versions. Version A now presents its introduction as a normal page section with a direct shop link, so it no longer blocks product access. The shared cart now has plus/minus controls for each size and updates the fictional total. The peer prefers Version B for the quickest path to product selection; the learner's final launch-version choice remains open pending live comparison.

**Remaining check:** after this change publishes, ask the same classmate to shop without coaching in Version A and Version B. Record the actual path, any hesitation, quantities/totals, and the preference reason. Then have them repeat the relevant task after the fix. Keep issue #4 open until the live check and retry are recorded.

Follow-up self-checks:

- Use Tab, Shift+Tab, Enter, and Space on the Version A intro, shop, and quantity controls; confirm visible focus and that the intro does not trap the shopper.
- Check the intro, product, cart, checkout, receipt, and order history at a phone-sized viewport.
- Adjust the cart from size M × 1 to M × 2 and back; verify the header count, line quantity, and $56/$28 fictional totals update together.
- Place the fake size M × 2 order, verify the receipt, reload in the same browser, and confirm the same reference and total appear in order history.
- Repeat the shared purchase and invalid ZIP check on Version B. Do not use real personal details.

## Final demo

Show both published versions, explain the Creator shopper and the competitor-inspired decision, place a fictional order, reload, and find the matching reference and total in order history. Explain the actual checks, the AI suggestions accepted or revised, and the classmate feedback and retest once completed. The receipt and browser history are demonstrations only; the site does not accept payment or create shipments.
