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

The classmate's source review and follow-up are recorded on [issue #4](https://github.com/ors2222/is117-brand-studio/issues/4). They prefer B's direct product path while valuing A's stronger brand introduction, and suggested a non-blocking optional intro and cart quantity controls. Their shopper stories and hypotheses are summarized earlier; the secondary DIY/personalization audience remains unvalidated.

**Owner direction and change:** Keep both A and B available, retain B's colorful product-first clarity and some of A's motion/brand personality, make the intro optional, and add cart plus/minus controls. [PR #11](https://github.com/ors2222/is117-brand-studio/pull/11) is merged and includes the hybrid at /final.html.

**Owner-recorded peer test:** On Dec. 8, Omari reported that the same classmate completed uncoached live checkout in both current A and B, easily found checkout, used false/demo data, liked the distinctive checkout and add-to-bag feature, and saw order details persist after refresh. Omari also reports that the peer viewed the combined storefront preview, said it joined both directions concisely and explained the brand, and completed an order whose details remained after reload. The classmate said the combined design was up to par. These observations are owner-relayed; no exact references, totals, device, or preview URL were provided. The expected public [final.html URL](https://ors2222.github.io/is117-brand-studio/final.html) returned 404 before PR #11 merged.

**Remaining checks:** The latest [Check and publish workflow](https://github.com/ors2222/is117-brand-studio/actions/runs/48079811272) failed at Prettier on this file, so Pages deployment was skipped. Fix the formatting, confirm Pages publishes /final.html and both updated A/B routes, then ask the same classmate to confirm the public hybrid route and verify quantity controls in A and B (M × 1 → M × 2 → M × 1; count and $28/$56 totals). The peer has reported a successful hybrid preview retry; record their public-route/quantity confirmation on issue #4 and keep it open until then. Use fictional checkout details only.

**What I need to check:** After the formatting fix, verify the Pages deployment, public final URL, A and B, keyboard focus, phone viewport, quantity changes, fictional checkout, and reloaded order history. Keep A and B available for comparison.

## Final demo

Show both published versions, explain the Creator shopper and the competitor-inspired decision, place a fictional order, reload, and find the matching reference and total in order history. Explain the actual checks, the AI suggestions accepted or revised, and the classmate feedback and retest once completed. The receipt and browser history are demonstrations only; the site does not accept payment or create shipments.

