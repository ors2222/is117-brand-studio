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

The classmate's source feedback is recorded in [issue #4](https://github.com/ors2222/is117-brand-studio/issues/4). They preferred Version B's direct shopping path while appreciating Version A's brand personality. Their suggestions were to make the Version A introduction optional and add quantity controls in the cart.

**Decision and change:** Keep A and B available. Preserve B's colorful, product-first approach with some of A's motion and brand character. PR #11 is merged: the Version A intro no longer blocks shopping, quantity controls are available in both A and B, and a combined hybrid storefront is included at `public/final.html`.

**Peer feedback relayed by Omari:** The classmate completed an uncoached checkout in both A and B, found checkout easily, used fictional information, liked the checkout and bag flow, and saw order details remain after refresh. The classmate also saw the combined storefront preview, said it brought the two directions together concisely and explained the brand, and reported its order details survived refresh. They considered that version up to par. These observations are relayed by Omari; no exact order reference, total, device, or preview URL was provided.

**Publication and remaining peer check:** The formatting correction passed [workflow run #81](https://github.com/ors2222/is117-brand-studio/actions/runs/48085132648), including the full check and Pages deployment on December 8, 2026. The public [hybrid storefront](https://ors2222.github.io/is117-brand-studio/final.html) now opens with links to A and B. I checked the cart quantity controls in the public hybrid: increasing and decreasing the M quantity updated the displayed quantity and total. The classmate has reported checkout in both A and positive feedback on the hybrid preview; they have not yet confirmed the public hybrid route or specifically checked quantity controls. Ask the same classmate to verify the public route and quantities in A and B (M × 1 → M × 2 → M × 1, including count and $28/$56 totals). Record that confirmation in issue #4 and keep it open until then. Use fictional checkout details only.

**My checks:** I verified the published hybrid URL and exercised one increase/decrease in the M cart; I did not place an order. The classmate's checkout and hybrid-preview feedback are reported by Omari. The storefront remains a classroom demo: it does not process payment or ship products. Audience, garment, and fit assumptions remain unvalidated.

## Final demo

Show both published versions, explain the Creator shopper and the competitor-inspired decision, place a fictional order, reload, and find the matching reference and total in order history. Explain the actual checks, the AI suggestions accepted or revised, and the classmate feedback and retest once completed. The receipt and browser history are demonstrations only; the site does not accept payment or create shipments.
