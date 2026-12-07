# Storefront update notes

These notes record the Version A welcome and receipt decisions for the IS117 store. Version B remains available as the comparison store.

## Version A welcome

The selected Version A direction adds a first-visit welcome dialog. The Blank Theory wordmark reveals from left to right, followed by “Enter store.” “Skip intro” is available immediately. The dialog appears once per browser tab session; its dismissal uses session storage only. The system reduced-motion preference disables the logo animation while keeping the welcome dialog and its controls available.

This supports the Creator archetype: the brand presents a plain white tee as room for a shopper’s point of view. The motion is a small identity moment, not a required step in checkout.

## Demo receipt

After a demo purchase, the receipt shows a check mark, thank-you message, generated reference, selected sizes and quantities, and fictional total. The order data continues to use the existing browser storage and order history. On refresh, the same saved reference and total should render again. Checkout uses demo data only; no payment or shipping occurs, and no personal details are stored.

## Documentary idea in this site

The React documentary discusses building interfaces from reusable pieces and changing information. This site is plain HTML, CSS, and JavaScript rather than React. The product selection, cart, checkout steps, receipt, and order history are separate page/interface pieces. A selected size and the order receipt are examples of changing state: JavaScript reads them from the browser’s saved demo data and renders the current view. The receipt update keeps those values visible after reload.

## Checks and remaining peer work

The existing A/B checks cover selecting two size M shirts, the $56.00 total, invalid ZIP rejection, placing a fake demo order, reloading, and finding the same reference and total in order history. After this update, repeat those checks on Version A and check the welcome dialog with keyboard input and a phone sized viewport. Classmate comparison and uncoached retry remain pending until a real classmate can try both versions. Do not treat the learner’s own checks as peer feedback.

GitHub issue [#4](https://github.com/ors2222/is117-brand-studio/issues/4) remains open for peer review and retry.

## Version B color research and direction

The brand promise is a plain white T-shirt as a platform for personal ideas: “wear your point of view.” The Creator archetype is about making and sharing, so Version B now uses a vivid stage around the product while keeping the shirt itself white and the shopping controls easy to scan.

### References

- [UNIQLO UT](https://www.uniqlo.com/us/en/contents/feature/ut-magazine/about/) describes T-shirts as a way to express interests and share culture through art, music, film, and more. That supports treating the shirt as a personal message.
- [Threadless artist shops](https://www.threadless.com/artists) centers independent artists and makes the maker visible. Blank Theory is not an artist marketplace, but the emphasis on human creativity supports a warm, maker-first voice.
- [Colorful Standard tees](https://colorfulstandard.com/en-us/collections/tees) shows that a basic tee can be presented through a broad color range, including Red Tangerine, Ultra Violet, and Kelly Green. This supports using color as a memorable identity around a simple garment.

### Palette choice

Version B keeps a clean modernist layout and gives it a more expressive stage: warm ivory for an inviting canvas, deep plum for readable text and the stage backdrop, coral for bold action, teal for openness, and acid lime for energetic visual accents. These meanings are this project’s design interpretation, not universal color meanings. The white shirt remains the focal point. Its supplied black-background concept image uses a screen blend on the plum stage so the shirt stays visible and the colorful stage shows around it. Contrast stays in dark plum text and buttons; coral and lime are accents rather than small body text.

The first version of B used near-black, gray, and off-white, which did not communicate the creative “put your thoughts and motion on stage” promise strongly enough. The new palette is the design revision. A phone check and uncoached classmate comparison remain to be completed.
