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

The classmate's source feedback is recorded in [issue #4](https://github.com/ors2222/is117-brand-studio/issues/4). They preferred Version B's direct shopping path while appreciating Version A's brand personality. They suggested cart quantity controls and making Version A's intro non-blocking. The owner chose to keep A and B live and make a B-color/A-motion hybrid.

**Changes:** [PR #11](https://github.com/ors2222/is117-brand-studio/pull/11) merged quantity controls into A and B and the hybrid storefront. [PR #12](https://github.com/ors2222/is117-brand-studio/pull/12) updated browser checks and route/receipt behavior. [PR #13](https://github.com/ors2222/is117-brand-studio/pull/13) centered the visible lettering in the intro. The intro overlay appears on entry; users can close it with X or continue using **Enter the shop**. The hybrid keeps B's colorful product-first feel and some of A's motion identity. The user-supplied “heavyweight cotton jersey (around 190–240 GSM)” detail has not been independently verified. The “Fictional demo price” notice is removed, the cart action says “Add to demo cart,” and the thank-you receipt appears after a successful demo checkout while saved order history remains available after reload.

**Peer report relayed by Omari:** The classmate completed uncoached live checkout in both A and B using demo information, found checkout easy, liked the distinctive checkout and save-for-later cart, and saw order details persist after refresh. They also viewed the combined storefront preview, said its brand message was clear and it combined the directions concisely, and considered it up to par. These are owner-relayed observations; the classmate has not yet reported a retry of the latest published hybrid after PR #14.

**Publication and checks:** Main [Pages workflow run #141](https://github.com/ors2222/is117-brand-studio/actions/runs/48108553471) passed checks and published PR #13 on December 8, 2026. I visually checked the live [hybrid storefront](https://ors2222.github.io/is117-brand-studio/final.html): the centered wordmark, floating tee accent, motion rings, X close control, and Enter the shop link are present. The peer should still retry the current public hybrid without coaching: try both entry actions; add the tee to the demo cart; complete checkout with fictional information; reload and find the saved order; and verify the Style Guide and Studio wordmarks return to the hybrid. Also test A and B quantity controls from M × 1 to M × 2 and back, checking the displayed count and current $35/$70 demo totals. Ask them to report the attempt in [issue #4](https://github.com/ors2222/is117-brand-studio/issues/4), which remains open until their current-site retry is recorded. Use fictional checkout data only.

## Final demo

Show both published versions, explain the Creator shopper and the competitor-inspired decision, place a fictional order, reload, and find the matching reference and total in order history. Explain the actual checks, the AI suggestions accepted or revised, and the classmate feedback and retest once completed. The receipt and browser history are demonstrations only; the site does not accept payment or create shipments.

## December 8 storefront refinement — PR #14

[PR #14](https://github.com/ors2222/is117-brand-studio/pull/14) prepares the next storefront refinement. It sets the concept price to $35, adds an adjustable product-page quantity, a white color swatch, a fabric and fit description card, and the footer country/USD tab with illustrated payment marks. The fit copy says the heavyweight cotton jersey is around 190–240 GSM, with a structured boxy drape; size down for a closer true-to-size fit, or choose the usual size for a baggy oversized look. This wording came from the owner and has not been independently verified. The sizing chart stays as supplied.

The checkout summary now includes the shirt image, selected size, and quantity. Store, style guide, studio, history, and checkout navigation return to the final hybrid; A and B remain reachable from the menu. The footer describes payment marks as concept visuals because checkout does not process payments.

**Published status:** PR #14 is merged. [Pages workflow run #173](https://github.com/ors2222/is117-brand-studio/actions/runs/48159593381) passed formatting, lint, server tests, 31 browser tests, and published the refinements on December 8, 2026. I visually checked the live [hybrid storefront](https://ors2222.github.io/is117-brand-studio/final.html), including the $35 price, swatch, size and quantity controls, fit card, and illustrated footer. After publication, the classmate was asked to retry the final hybrid without coaching: use X or Enter, adjust quantity, checkout with fictional details, reload to find order history, and confirm the shop links return to the hybrid while A and B remain accessible. The retest result is pending. Keep [issue #4](https://github.com/ors2222/is117-brand-studio/issues/4) open until it is recorded.
