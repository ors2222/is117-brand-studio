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

**Peer report relayed by Omari:** The classmate completed uncoached live checkout in both A and B using demo information, found checkout easy, liked the distinctive checkout and save-for-later cart, and saw order details persist after refresh. They also viewed the combined storefront preview, said its brand message was clear and it combined the directions concisely, and considered it up to par. These are owner-relayed observations; the classmate later reported a completed classroom retry of the final hybrid, recorded below.

**Publication and checks:** Main [Pages workflow run #141](https://github.com/ors2222/is117-brand-studio/actions/runs/48108553471) passed checks and published PR #13 on December 8, 2026. I visually checked the live [hybrid storefront](https://ors2222.github.io/is117-brand-studio/final.html): the centered wordmark, floating tee accent, motion rings, X close control, and Enter the shop link are present. The peer should still retry the current public hybrid without coaching: try both entry actions; add the tee to the demo cart; complete checkout with fictional information; reload and find the saved order; and verify the Style Guide and Studio wordmarks return to the hybrid. Also test A and B quantity controls from M × 1 to M × 2 and back, checking the displayed count and current $35/$70 demo totals. Ask them to report the attempt in [issue #4](https://github.com/ors2222/is117-brand-studio/issues/4), which remains open until their current-site retry is recorded. Use fictional checkout data only.

## Final demo

Show A, B, and the final hybrid; explain the Creator shopper and competitor-inspired decision; place a fictional order with a made-up ZIP; review the approximate city/state map and queued demo message; reload and find the matching reference and total in order history. Explain the actual checks, the AI suggestions accepted or revised, and the classmate feedback and retest once completed. The receipt and browser history are demonstrations only; the site does not accept payment or create shipments.

## December 8 storefront refinement — PR #14

[PR #14](https://github.com/ors2222/is117-brand-studio/pull/14) prepares the next storefront refinement. It sets the concept price to $35, adds an adjustable product-page quantity, a white color swatch, a fabric and fit description card, and the footer country/USD tab with illustrated payment marks. The fit copy says the heavyweight cotton jersey is around 190–240 GSM, with a structured boxy drape; size down for a closer true-to-size fit, or choose the usual size for a baggy oversized look. This wording came from the owner and has not been independently verified. The sizing chart stays as supplied.

The checkout summary now includes the shirt image, selected size, and quantity. Store, style guide, studio, history, and checkout navigation return to the final hybrid; A and B remain reachable from the menu. The footer describes payment marks as concept visuals because checkout does not process payments.

**Published status:** PR #14 is merged. [Pages workflow run #173](https://github.com/ors2222/is117-brand-studio/actions/runs/48159593381) passed formatting, lint, server tests, 31 browser tests, and published the refinements on December 8, 2026. I visually checked the live [hybrid storefront](https://ors2222.github.io/is117-brand-studio/final.html), including the $35 price, swatch, size and quantity controls, fit card, and illustrated footer. The classmate's later classroom retry is recorded below; the current map art and product spec card are visual refinements after that checkout-flow test.

## December 8 storefront polish — PR #15

[Issue #15](https://github.com/ors2222/is117-brand-studio/issues/15) tracks the additional product hierarchy, navigation, and receipt work. PR #15 documented the initial polish. The follow-up [PR #16](https://github.com/ors2222/is117-brand-studio/pull/16) is now merged and published.

The product area now puts “Color: White” above the white swatch and removes the duplicate Color / Brand identity / Material list and the extra Choose a size shortcut; the supplied sizing chart stays. The user-requested cotton weight and size-down/relaxed oversized fit guidance remain in their own fabric/fit card. Mission statement and FAQ come before Style guide and Studio. The Blank Theory wordmark and return routes lead to the final hybrid; A and B remain separately available. The former generic coral studio panel is now a rounded, bubbly, motion-aware creator panel aligned with the Blank Theory idea of a simple tee as a canvas for personal expression. The interaction takes broad inspiration from familiar ecommerce patterns while using original Blank Theory styling and copy.

After placing a fictional demo order, the receipt can show an approximate ZIP-area map, returned city/state, and “queued for processing” demo status. Omari explicitly approved sending only the entered five-digit ZIP to Zippopotam.us. Name and street are not sent; the ZIP and lookup result are not saved in order history. The map is a rough location illustration, not live shipping or order tracking. If lookup fails, the demo checkout still completes and explains that the map is unavailable.

**Checks:** All 31 Playwright Chromium tests passed, including mocked ZIP lookup, city/state, map marker, checkout history privacy, routes, keyboard behavior, responsive width, and accessibility checks. `npm run lint` passed. GitHub Actions [run #177](https://github.com/ors2222/is117-brand-studio/actions/runs/48202262416) passed the complete CI workflow on the final PR, and [Pages run #179](https://github.com/ors2222/is117-brand-studio/actions/runs/48202588100) passed and published the merged release. An earlier local Windows symlink test was blocked by sandbox `EPERM`; Linux CI completed the full check successfully.

**Next peer check:** A retry request is on [issue #4](https://github.com/ors2222/is117-brand-studio/issues/4). The same classmate has been asked on issue #4 to use the published hybrid without coaching, exercise the ZIP-to-map receipt and order-history reload, confirm Blank Theory returns from checkout to the hybrid, and check the menu order and A/B access. Their post-PR #16 retry is pending; keep issue #4 open until they record it.

## December 9 finalized creator and checkout update — PR #16

[PR #16](https://github.com/ors2222/is117-brand-studio/pull/16) is merged and published. The final hybrid keeps A and B available while routing the Blank Theory wordmark and returns from checkout, Style Guide, and Studio to the hybrid. The branded intro can be dismissed with X or continued through “Enter the shop”; the menu places Mission and FAQ before Style Guide and Studio. The product page presents “Color: White” with a swatch, price and font hierarchy, quantity controls, unchanged size chart, and owner-supplied heavyweight cotton jersey and fit guidance. The creator panel uses original rounded, motion-aware Blank Theory styling.

After a demo checkout, the ZIP lookup sends only the five-digit ZIP to Zippopotam.us and displays the approximate returned city/state on an illustrative map with “queued for processing” prototype status. No ZIP or lookup coordinates are saved; this is not shipping, tracking, or a real order. Payment marks remain illustrative. GitHub CI [run #178](https://github.com/ors2222/is117-brand-studio/actions/runs/48202262416) passed; GitHub Pages [run #179](https://github.com/ors2222/is117-brand-studio/actions/runs/48202588100) published the merge. The classmate later completed that retry in class; details are recorded in the following final retest section.

## Final classroom retest and visual polish — PR #17

The classmate tested the final hybrid on Omari's laptop in class. They reported checkout succeeded, the order remained in history after reload, the Blank Theory wordmark returned to the hybrid, and Versions A and B remained accessible. They also confirmed the ZIP-area lookup/map worked. This is peer-reported checkout evidence; the map illustration and fabric-detail card below are subsequent visual refinements.

The checkout map now uses an original, moderately detailed neighborhood illustration: a river, park shapes, a street grid, two highlighted avenues, and a marker centered on the city/state returned for the ZIP. The streets are decorative and are explicitly labeled as not street-accurate or live tracking. No new location data is stored.

The headline “Turn your creativity into art and wear it as your statement.” remains. Near the product controls, the fabric detail is presented in a rounded, two-part spec card: “Heavyweight cotton jersey” plus an “around 190–240 GSM” weight pill. This makes the material easier to scan like a product specification while keeping it clearly part of the Blank Theory palette and typography. The product details remain owner-supplied concept copy and are not independently verified.

For hierarchy only, I used [Shopify's product-page guidance and examples](https://www.shopify.com/blog/product-page), which emphasizes fit and fabric information, and a streetwear product page that surfaces fabric weight in its product specs ([SHOPHOODIE](https://shophoodielondon.com/products/shophoodie-motivation-club-unisex-oversized-cotton-t-shirt)). The Blank Theory layout, wording, map drawing, and visual treatment are original rather than copied.

## December 10 personal storefront redesign — homepage and product page

A later personal design pass separates brand introduction from shopping details. The new [home page](https://ors2222.github.io/is117-brand-studio/home.html) presents the “Turn your creativity into art and wear it as your statement” message and a model-led product card. The [product page](https://ors2222.github.io/is117-brand-studio/final.html) keeps the price, fit/fabric concept details, size chart, quantity controls, demo cart, and checkout together, while moving front, back, and on-model views into a side gallery selector. Version A and Version B remain accessible from the menu.

The model is an original vector fashion illustration showing a relaxed, oversized tee, rather than a sourced brand photo. The visual direction uses broad ecommerce cues observed in [PHOLOH](https://pholoh.us/) (size-forward shopping and a product-first catalog) and [True Religion](https://www.truereligion.com/mens-tops-view-all?lang=default) (on-model product presentation and heavyweight/oversized tee labeling). The page structure, artwork, copy, and palette are original to Blank Theory. No customer test is claimed for this personal redesign; future portfolio visitors can review it as an iteration beyond the class project.
