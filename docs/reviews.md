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

The classmate's source review and follow-up are recorded on [issue #4](https://github.com/ors2222/is117-brand-studio/issues/4). They prefer B's direct product path while valuing A's stronger brand introduction, and suggested a non-blocking optional intro and cart quantity controls. Their source-based shopper stories and hypotheses are summarized earlier in this record; the secondary DIY/personalization audience remains unvalidated.

**Owner direction and change:** keep both existing A and B available, retain B's colorful product-first clarity and some of A's motion/brand personality, make the intro optional, and give cart users plus/minus controls. PR #11 implements those changes and adds the hybrid at public/final.html. The PR workflow passed on the code head before its documentation refresh. The PR is still open; current Pages does not yet serve /final.html.

**Owner-recorded peer test:** On Dec. 8, Omari reported that the same classmate completed uncoached live checkout in both current A and B, easily found checkout, used false/demo data, liked the distinctive checkout and add-to-bag feature, and saw order details persist after refresh. Omari also reports that the peer viewed the combined storefront preview, said it combined the designs concisely and explained the brand, and completed a test order whose details remained after reload. These observations are owner-relayed; the classmate has not authored these reports on GitHub, and no exact references, totals, device, or preview URL were provided. The expected public [final.html URL](https://ors2222.github.io/is117-brand-studio/final.html) returned GitHub Pages 404 on Dec. 8 while PR #11 was open.

**Remaining checks:** after the latest PR checks pass and PR #11 merges, verify Pages publishes /final.html and both updated A/B routes. Ask the same classmate to retry from the public hybrid URL, confirm the intro is skippable and order details persist after reload, and verify quantity controls in A and B (M × 1 → M × 2 → M × 1; count and $28/$56 totals). Record actual public-site observations on issue #4 and keep it open until those checks are recorded. Use fictional checkout details only.
## Final demo

Show both published versions, explain the Creator shopper and the competitor-inspired decision, place a fictional order, reload, and find the matching reference and total in order history. Explain the actual checks, the AI suggestions accepted or revised, and the classmate feedback and retest once completed. The receipt and browser history are demonstrations only; the site does not accept payment or create shipments.
