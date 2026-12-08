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

The classmate's repository/code review is recorded on [issue #4](https://github.com/ors2222/is117-brand-studio/issues/4). They describe a creative shopper choosing size M, adding two shirts, completing a demo checkout, then finding the receipt. They prefer B's direct product path while valuing A's stronger brand introduction. They suggested making A's intro optional and adding cart quantity controls. This was a code review, not an independent live checkout or observed usability session. The Dec. 7 follow-up on issue #4 also describes a creative, style-conscious primary shopper and proposes a DIY/personalization activity as a secondary audience. It adds three stories: understand the shirt/sizing, select M × 2 and see $56 before checkout, and recover the saved reference after reload. The secondary audience remains the peer's hypothesis, not validated research.

**Owner direction:** use B's colorful, product-first presentation as the lead, preserve some of A's motion and brand personality, and keep the intro optional and non-blocking. A hybrid prototype now exists as [`public/final.html` on PR #11's branch](https://github.com/ors2222/is117-brand-studio/blob/improve/cart-quantity-nonblocking-intro/public/final.html), with its [hybrid styling](https://github.com/ors2222/is117-brand-studio/blob/improve/cart-quantity-nonblocking-intro/public/final.css). It is a preview in the open PR, not a live published storefront. PR #11 also proposes shared plus/minus controls for A and B. Keep current live A and B unchanged for the peer's baseline.

**What the classmate still needs to do:** before PR #11 merges, test the current live [Version A](https://ors2222.github.io/is117-brand-studio/) and [Version B](https://ors2222.github.io/is117-brand-studio/version-b.html) without coaching. Ask them first to state the shopper story and how they would tell it worked. In each version, start with a clean cart, choose M, add two shirts, check the fictional $56 total, complete demo checkout with a sample five-digit ZIP only, reload, and find the same reference and total in Order History. Record their path, pauses, confusion, cart steps, and visual preference. After PR #11 passes, is merged, and Pages deploys, have the same classmate repeat the same task in both versions; additionally change M × 1 to M × 2 and back and check count and $28/$56 totals. Record actual observations on issue #4. Do not claim either session is complete or close the issue until the baseline, change, and retry are documented.

**What I need to check:** keep the current A/B live until the classmate finishes baseline; then merge/publish PR #11 and verify the new hybrid page at `/final.html`, plus the updated A/B cart controls. Check links, keyboard focus, narrow viewport, demo checkout and reloaded order-history reference. Keep A and B available as comparisons. Use fictional data only.

## Final demo

Show both published versions, explain the Creator shopper and the competitor-inspired decision, place a fictional order, reload, and find the matching reference and total in order history. Explain the actual checks, the AI suggestions accepted or revised, and the classmate feedback and retest once completed. The receipt and browser history are demonstrations only; the site does not accept payment or create shipments.
