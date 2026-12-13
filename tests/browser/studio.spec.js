import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("Version A's introduction is non-blocking and skippable", async ({
  page,
}) => {
  await page.goto("/");
  const intro = page.locator("#welcome-intro");
  await expect(intro).toBeVisible();
  await expect(page.locator("dialog#welcome-intro")).toHaveCount(0);
  await expect(page.locator("#product-title")).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Skip intro", exact: true }),
  ).toHaveAttribute("href", "#product-title");
  await page.getByRole("link", { name: "Skip intro", exact: true }).click();
  await expect(page).toHaveURL(/#product-title$/);
});

test("home intro can be dismissed or entered", async ({ page }) => {
  await page.goto("/home.html");
  const intro = page.locator("#hybrid-intro");
  await expect(intro).toBeVisible();
  await expect(page.locator(".hybrid-intro-mark img")).toHaveAttribute(
    "alt",
    "Blank Theory",
  );

  await page.getByRole("button", { name: "Close brand introduction" }).click();
  await expect(intro).toBeHidden();

  await page.evaluate(() => {
    sessionStorage.removeItem("blank-theory-hybrid-intro-dismissed");
  });
  await page.reload();
  await expect(intro).toBeVisible();
  await page.getByRole("link", { name: "Enter the shop" }).click();
  await expect(intro).toBeHidden();
  await expect(page).toHaveURL(/home\.html#home$/);
});

test("style guide and studio wordmarks return to the home page", async ({
  page,
}) => {
  for (const route of ["/styleguide.html", "/studio.html"]) {
    await page.goto(route);
    await page.locator(".brand-link").click();
    await expect(page).toHaveURL(/home\.html$/);
    await expect(page.locator("#hybrid-intro")).toBeVisible();
  }
});

test("cart quantity controls update the total in all storefronts", async ({
  page,
}) => {
  for (const route of ["/", "/version-b.html", "/final.html"]) {
    await page.goto(route);
    await page.locator("#bag-open").click();
    const containerName = "cart";
    const clearBag = page.getByRole("button", {
      name: `Empty demo ${containerName}`,
    });
    if (await clearBag.isEnabled()) await clearBag.click();
    await page
      .getByRole("button", { name: `Close demo ${containerName}` })
      .click();

    await page.locator('input[name="size"][value="M"]').check();
    await page.getByRole("button", { name: "Add to demo cart" }).click();
    await page.locator("#bag-open").click();
    await page
      .getByRole("button", {
        name: "Add one more size M shirt to demo cart",
      })
      .click();
    await expect(page.locator("#bag-items")).toContainText(
      "Size M · Quantity 2",
    );
    await expect(page.locator("#bag-count")).toHaveText("2");
    await expect(page.locator("#bag-total")).toHaveText(
      "Fictional demo total: $70.00 USD",
    );

    await page
      .getByRole("button", {
        name: "Remove one size M shirt from demo cart",
      })
      .click();
    await expect(page.locator("#bag-items")).toContainText(
      "Size M · Quantity 1",
    );
    await expect(page.locator("#bag-total")).toHaveText(
      "Fictional demo total: $35.00 USD",
    );
    await page
      .getByRole("button", {
        name: "Remove one size M shirt from demo cart",
      })
      .click();
    await expect(page.locator("#bag-items li")).toHaveCount(0);
    await expect(page.locator("#bag-count")).toHaveText("0");
    await expect(page.locator("#bag-total")).toHaveText(
      "Fictional demo total: $0.00 USD",
    );
    await expect(page.locator("#checkout-button")).toBeDisabled();
  }
});

test("negative: adding without a size explains the problem and keeps the cart empty", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("button", { name: "Add to demo cart", exact: true })
    .click();
  await expect(page.locator("#size-error")).toBeVisible();
  await expect(page.locator("#size-error")).not.toBeEmpty();
  await expect(page.locator(".bag-count")).toHaveText("0");
  await expect(page.locator("#bag-toast")).toBeHidden();
});

test("positive: shoppers can open the side bag, review items and prices, then empty it", async ({
  page,
}) => {
  await page.goto("/");
  await page.locator('input[name="size"][value="M"]').check();
  await page
    .getByRole("button", { name: "Add to demo cart", exact: true })
    .click();
  await expect(page.locator("#bag-count")).toHaveText("1");
  await expect(page.locator("#bag-status")).toContainText("size M");
  await expect(page.locator("#bag-total")).toHaveText(
    "Fictional demo total: $35.00 USD",
  );
  await expect(page.locator("#bag-toast")).toBeVisible();
  await expect(page.locator("#bag-toast-message")).toHaveText(
    "Added 1 white T-shirt in size M to your demo cart.",
  );
  await page.getByRole("link", { name: "View demo cart" }).click();
  await expect(page.locator("#demo-bag")).toBeVisible();
  await expect(page.locator("#demo-bag")).toHaveCSS(
    "background-color",
    "rgb(242, 230, 214)",
  );
  expect(
    await page
      .locator("#demo-bag")
      .evaluate(
        (dialog) => getComputedStyle(dialog, "::backdrop").backgroundColor,
      ),
  ).toBe("rgba(16, 15, 20, 0.55)");
  await expect(page.locator("#bag-items")).toContainText("Size M · Quantity 1");
  await expect(page.locator("#bag-items")).toContainText(
    "$35.00 each · $35.00 subtotal",
  );
  await expect(page.locator("#bag-items img")).toHaveAttribute(
    "alt",
    "Front view of a white T-shirt",
  );
  await expect(page.locator("#bag-items img")).toHaveJSProperty(
    "naturalWidth",
    1680,
  );
  await page.setViewportSize({ width: 375, height: 812 });
  const drawerBounds = await page
    .locator("#demo-bag")
    .evaluate((dialog) => dialog.getBoundingClientRect().toJSON());
  expect(drawerBounds.x).toBeGreaterThanOrEqual(0);
  expect(drawerBounds.right).toBeLessThanOrEqual(375);
  await page.getByRole("button", { name: "Close demo cart" }).click();
  await expect(page.locator("#demo-bag")).toBeHidden();
  await expect(page.locator("#bag-open")).toBeFocused();
  await page.locator("#bag-open").click();
  await expect(page.locator("#demo-bag")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#demo-bag")).toBeHidden();
  await expect(page.locator("#bag-open")).toBeFocused();

  await page.locator('input[name="size"][value="XXL"]').check();
  await page
    .getByRole("button", { name: "Add to demo cart", exact: true })
    .click();
  await expect(page.locator("#bag-count")).toHaveText("2");
  await page.locator("#bag-open").click();
  await expect(page.locator("#bag-items li")).toHaveCount(2);
  await expect(page.locator("#bag-items")).toContainText(
    "Size XXL · Quantity 1",
  );
  await expect(page.locator("#bag-total")).toHaveText(
    "Fictional demo total: $70.00 USD",
  );
  await page
    .getByRole("button", { name: "Empty demo cart", exact: true })
    .click();
  await expect(page.locator("#bag-count")).toHaveText("0");
  await expect(page.locator("#bag-total")).toHaveText(
    "Fictional demo total: $0.00 USD",
  );
  await expect(page.locator("#checkout-button")).toBeDisabled();
});

test("the cart survives reload and a new browser context until emptied", async ({
  page,
  browser,
}) => {
  await page.goto("/");
  await page.locator('input[name="size"][value="L"]').check();
  await page
    .getByRole("button", { name: "Add to demo cart", exact: true })
    .click();
  await page.reload();
  await expect(page.locator("#bag-count")).toHaveText("1");
  await page.locator("#bag-open").click();
  await expect(page.locator("#bag-items")).toContainText("Size L");
  await expect(page.locator("#bag-total")).toHaveText(
    "Fictional demo total: $35.00 USD",
  );

  const savedState = await page.context().storageState();
  const reopenedContext = await browser.newContext({
    storageState: savedState,
  });
  try {
    const reopenedPage = await reopenedContext.newPage();
    await reopenedPage.goto("/");
    await expect(reopenedPage.locator("#bag-count")).toHaveText("1");
    await reopenedPage.locator("#bag-open").click();
    await expect(reopenedPage.locator("#bag-items")).toContainText("Size L");
    await reopenedPage
      .getByRole("button", { name: "Empty demo cart", exact: true })
      .click();
    await expect(reopenedPage.locator("#bag-count")).toHaveText("0");
  } finally {
    await reopenedContext.close();
  }
});

test("demo checkout validates, reviews, and saves an order in browser history", async ({
  page,
}) => {
  const externalRequests = [];
  await page.route("https://api.zippopotam.us/us/07102", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        places: [
          {
            "place name": "Newark",
            state: "New Jersey",
            "state abbreviation": "NJ",
            latitude: "40.7357",
            longitude: "-74.1724",
          },
        ],
      }),
    }),
  );
  page.on("request", (request) => {
    if (new URL(request.url()).hostname !== "127.0.0.1") {
      externalRequests.push(request.url());
    }
  });
  await page.goto("/");
  await page.locator('input[name="size"][value="M"]').check();
  await page
    .getByRole("button", { name: "Add to demo cart", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Add to demo cart", exact: true })
    .click();
  await page.locator("#bag-open").click();
  await expect(page.locator("#demo-bag")).toBeVisible();
  await page.locator("#checkout-button").click();
  await expect(page).toHaveURL(/checkout\.html$/);
  await page.locator("#demo-name").fill("Sample Shopper");
  await page.locator("#demo-address").fill("123 Example Street");
  await page.locator("#demo-zip").fill("12abc");
  await page.getByRole("button", { name: "Continue to review" }).click();
  await expect(page.locator("#checkout-shipping-step")).toBeVisible();
  await expect(page.locator("#checkout-review-step")).toBeHidden();
  expect(
    await page.locator("#demo-zip").evaluate((input) => input.validity.valid),
  ).toBe(false);

  await page.locator("#demo-zip").fill("07102");
  await expect(page.locator("#delivery-estimate")).toContainText(
    "Select Continue to review",
  );
  await page.getByRole("button", { name: "Continue to review" }).click();
  await expect(page.locator("#checkout-shipping-step")).toBeHidden();
  await expect(page.locator("#checkout-review-step")).toBeVisible();
  await expect(page.locator("#review-items")).toContainText("Quantity 2");
  await expect(page.locator("#review-total")).toHaveText(
    "Fictional demo total: $70.00 USD",
  );
  await page.getByRole("button", { name: "Back to delivery details" }).click();
  await expect(page.locator("#checkout-shipping-step")).toBeVisible();
  await expect(page.locator("#demo-zip")).toHaveValue("07102");
  await page.getByRole("button", { name: "Continue to review" }).click();
  await expect(page.locator("#review-total")).toHaveText(
    "Fictional demo total: $70.00 USD",
  );
  await page.getByRole("button", { name: "Place demo order" }).click();

  await expect(page.locator("#checkout-receipt")).toBeVisible();
  await expect(page.locator(".receipt-success-mark")).toBeVisible();
  await expect(page.locator("#receipt-items")).toContainText(
    "White T-shirt · Size M · Quantity 2 · $70.00",
  );
  await expect(page.locator("#receipt-message")).toContainText(
    "queued for processing",
  );
  await expect(page.locator("#receipt-message")).toContainText(
    "no real order, payment, personal details, or shipment",
  );
  await expect(page.locator("#order-location-card")).toBeVisible();
  await expect(page.locator("#order-location-place")).toHaveText("Newark, NJ");
  await expect(page.locator("#order-map")).toBeVisible();
  await expect(page.locator("#order-map-marker")).not.toHaveAttribute(
    "transform",
    "translate(200 115)",
  );
  const reference = await page.locator("#receipt-reference").textContent();
  const total = await page.locator("#receipt-total").textContent();
  expect(reference).toMatch(/^BT-DEMO-/);
  expect(total).toBe("$70.00 USD");
  await expect(page.locator(".bag-count")).toHaveText("0");
  const savedState = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("blank-theory-demo-state")),
  );
  expect(savedState.bag).toEqual([]);
  expect(savedState.receipt).toMatchObject({
    reference,
    totalCents: 7000,
    items: ["M", "M"],
  });
  expect(savedState.orders).toHaveLength(1);
  expect(savedState.orders[0]).toMatchObject({ reference, totalCents: 7000 });
  expect(JSON.stringify(savedState)).not.toContain("Sample Shopper");
  expect(JSON.stringify(savedState)).not.toContain("123 Example Street");
  expect(JSON.stringify(savedState)).not.toContain("07102");
  expect(externalRequests).toEqual([
    "https://api.zippopotam.us/us/07102",
    "https://api.zippopotam.us/us/07102",
  ]);

  await page.reload();
  await expect(page.locator("#checkout-receipt")).toBeHidden();
  await page.getByRole("link", { name: "View demo order history" }).click();
  await expect(page).toHaveURL(/orders\.html$/);
  await expect(page.locator("#order-history-list")).toContainText(reference);
  await expect(page.locator("#order-history-list")).toContainText("$70.00 USD");
  await page.getByRole("button", { name: "Clear demo order history" }).click();
  await page.reload();
  await expect(page.locator("#order-history-empty")).toBeVisible();
});

test("demo checkout does not require a name or street address", async ({
  page,
}) => {
  await page.route("https://api.zippopotam.us/us/*", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        places: [
          {
            "place name": "Newark",
            state: "New Jersey",
            "state abbreviation": "NJ",
            latitude: "40.7357",
            longitude: "-74.1724",
          },
        ],
      }),
    }),
  );
  await page.goto("/");
  await page.locator('input[name="size"][value="S"]').check();
  await page
    .getByRole("button", { name: "Add to demo cart", exact: true })
    .click();
  await page.locator("#bag-open").click();
  await page.locator("#checkout-button").click();
  await expect(page).toHaveURL(/checkout\.html$/);
  await page.locator("#demo-zip").fill("07102");
  await page.getByRole("button", { name: "Continue to review" }).click();
  await page.getByRole("button", { name: "Place demo order" }).click();
  await expect(page.locator("#checkout-receipt")).toBeVisible();
});

test("the left menu works with keyboard and opens Home, Mission, and FAQ pages", async ({
  page,
}) => {
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Open menu" });
  await toggle.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#store-menu")).toBeVisible();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(page.locator("#store-menu")).toBeHidden();
  await expect(toggle).toBeFocused();

  await toggle.click();
  await page.getByRole("link", { name: "Mission statement" }).click();
  await expect(page).toHaveURL(/mission\.html$/);
  await expect(
    page.getByRole("heading", { name: "A blank canvas for a point of view." }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Try a small creative prompt." }),
  ).toBeVisible();
  await expect(page.getByText("No purchase or sign-up needed.")).toBeVisible();

  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("link", { name: "FAQ", exact: true }).click();
  await expect(page).toHaveURL(/faq\.html$/);
  await expect(
    page.getByRole("heading", { name: "Frequently asked questions." }),
  ).toBeVisible();
});

test("the product page exposes the supplied measurement chart and working shirt views", async ({
  page,
}) => {
  await page.goto("/final.html");
  await expect(
    page.getByRole("link", {
      name: "Compare measurements before choosing",
    }),
  ).toHaveAttribute("href", "#size-chart");
  await page.locator("#size-chart summary").click();
  await expect(page.locator("#size-chart table tbody tr")).toHaveCount(5);
  await expect(page.locator("#size-chart")).toContainText("XXL");
  await expect(page.locator("#size-chart")).toContainText("20.5");
  await expect(page.locator("#size-chart")).toContainText(
    "not been independently verified",
  );

  await expect(page.locator(".shirt-image")).toHaveJSProperty("complete", true);
  await expect(page.locator(".shirt-image")).toHaveJSProperty(
    "naturalWidth",
    1680,
  );
  await expect(page.locator(".shirt-image")).toHaveJSProperty(
    "naturalHeight",
    1280,
  );
  await expect(page.locator(".shirt-image")).toHaveCSS(
    "background-color",
    "rgba(0, 0, 0, 0)",
  );
  await expect(page.locator(".gallery-arrow")).toHaveCount(2);
  await page.getByRole("button", { name: "Next product image" }).click();
  await expect(page.locator(".shirt-image")).toHaveAttribute(
    "alt",
    "Back view of a blank white T-shirt",
  );
  await page.getByRole("button", { name: "Previous product image" }).click();
  await expect(page.locator(".shirt-image")).toHaveAttribute(
    "alt",
    "Front view of a blank white T-shirt",
  );
  await page.getByRole("button", { name: "Next product image" }).click();
  await page.getByRole("button", { name: "Next product image" }).click();
  await expect(page.locator("#view-label")).toHaveCount(0);
  await expect(page.locator("#shirt-gallery-image")).toHaveAttribute(
    "data-view",
    "model-one",
  );
  await page.getByRole("button", { name: "Next product image" }).click();
  await expect(page.locator("#shirt-gallery-image")).toHaveAttribute(
    "data-view",
    "model-two",
  );
  await expect(page.locator("#shirt-gallery-image")).toHaveAttribute(
    "src",
    /15241179/,
  );
});

test("keyboard: size controls and the demo cart work without a mouse", async ({
  page,
}) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await page.locator('input[name="size"][value="S"]').focus();
  await page.keyboard.press("Space");
  await page.keyboard.press("ArrowRight");
  await expect(page.locator('input[name="size"][value="M"]')).toBeChecked();
  await page.keyboard.press("Tab");
  await expect(page.locator("#size-chart summary")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("button", { name: "Decrease quantity" }),
  ).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.locator("#product-quantity")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("button", { name: "Increase quantity" }),
  ).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("button", { name: "Add to demo cart", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#bag-count")).toHaveText("1");
});

test("the selected brand direction remains shared by the storefront and live guide", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("#product-title")).toHaveText(
    "Turn your creativity into art and wear it as your statement.",
  );
  await expect(page.locator(".product-intro")).toHaveText(
    "A simple white tee that leaves room for your point of view.",
  );
  await expect(page.locator(".visual-panels .panel")).toHaveCount(3);
  await expect(page.locator(".wordmark")).toHaveAttribute(
    "alt",
    "Blank Theory wordmark",
  );

  await page.goto("/styleguide.html");
  await expect(page.locator("#guide-title")).toContainText("Blank Theory");
  await expect(page.getByText("Postmodernist-leaning")).toBeVisible();
  await expect(
    page.locator('[data-color-token="--color-panel-coral"]'),
  ).not.toBeEmpty();
  await expect(page.locator(".starter-notice")).toContainText(
    "learner-approved; the palette remains provisional",
  );
  await expect(page.locator('[data-color-token="--color-cream"]')).toHaveText(
    "#f2e6d6",
  );
});

for (const route of [
  "/",
  "/final.html",
  "/styleguide.html",
  "/studio.html",
  "/mission.html",
  "/faq.html",
  "/checkout.html",
  "/orders.html",
]) {
  test(`page integrity and automated accessibility: ${route}`, async ({
    page,
  }) => {
    const failures = [];
    page.on("pageerror", (error) => failures.push(error.message));
    page.on("response", (response) => {
      if (
        response.url().startsWith("http://127.0.0.1:5174") &&
        response.status() >= 400
      ) {
        failures.push(`${response.status()} ${response.url()}`);
      }
    });
    await page.goto(route);
    await expect(page.getByRole("main")).toBeVisible();
    const brokenImages = await page
      .locator("img")
      .evaluateAll((images) =>
        images
          .filter((image) => !image.complete || image.naturalWidth === 0)
          .map((image) => image.src),
      );
    expect(brokenImages).toEqual([]);
    const links = await page
      .locator("a[href]")
      .evaluateAll((anchors) =>
        anchors.map((anchor) => anchor.getAttribute("href")),
      );
    for (const href of links) {
      if (href.startsWith("#")) {
        expect(
          await page.locator(`[id="${href.slice(1)}"]`).count(),
          href,
        ).toBeGreaterThan(0);
      } else if (!/^(https?:|mailto:)/.test(href)) {
        const response = await page.request.get(new URL(href, page.url()).href);
        expect(response.ok(), href).toBeTruthy();
      }
    }
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(results.violations).toEqual([]);
    expect(failures).toEqual([]);
  });

  test(`narrow screen: readable page without horizontal overflow ${route}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(route);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBeTruthy();
    await expect(page.getByRole("main")).toBeVisible();
  });
}

test("mobile shoppers can use menus, cart, checkout, and order history in each storefront", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });

  for (const route of ["/", "/version-b.html", "/final.html"]) {
    await page.goto(route);
    const assertNoHorizontalOverflow = async () => {
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
      ).toBeTruthy();
    };
    await assertNoHorizontalOverflow();

    await page.locator("#menu-toggle").click();
    await page.getByRole("link", { name: "Mission statement" }).click();
    await expect(page).toHaveURL(/mission\.html$/);
    await assertNoHorizontalOverflow();
    await page.locator("#menu-toggle").click();
    await page.getByRole("link", { name: "FAQ", exact: true }).click();
    await expect(page).toHaveURL(/faq\.html$/);
    await assertNoHorizontalOverflow();
    await page.locator("#menu-toggle").click();
    await page.getByRole("link", { name: "Shop · Final hybrid" }).click();
    await expect(page).toHaveURL(/final\.html$/);

    // Return to the comparison route before checking its version-specific flow.
    await page.goto(route);
    if (route === "/final.html") {
      await page.getByRole("button", { name: "Next product image" }).click();
      await expect(page.locator("#shirt-gallery-image")).toHaveAttribute(
        "alt",
        "Back view of a blank white T-shirt",
      );
      await page
        .getByRole("button", { name: "Previous product image" })
        .click();
    } else {
      await page.getByRole("button", { name: "Back view" }).click();
      await expect(page.locator("#shirt-gallery-image")).toHaveAttribute(
        "alt",
        "Back view of a blank white T-shirt",
      );
      await page.getByRole("button", { name: "Front view" }).click();
    }
    await expect(page.locator("#shirt-gallery-image")).toHaveAttribute(
      "alt",
      "Front view of a blank white T-shirt",
    );

    await page
      .getByRole("button", { name: "Add to demo cart", exact: true })
      .click();
    await expect(page.locator("#size-error")).toBeVisible();
    await page.locator('input[name="size"][value="M"]').check();
    await page
      .getByRole("button", { name: "Add to demo cart", exact: true })
      .click();
    await page.reload();
    await expect(page.locator("#bag-count")).toHaveText("1");
    await assertNoHorizontalOverflow();

    await page.locator("#bag-open").click();
    await expect(page.locator("#demo-bag")).toBeVisible();
    const drawerBounds = await page
      .locator("#demo-bag")
      .evaluate((dialog) => dialog.getBoundingClientRect().toJSON());
    expect(drawerBounds.x).toBeGreaterThanOrEqual(0);
    expect(drawerBounds.right).toBeLessThanOrEqual(375);
    await page
      .getByRole("button", { name: "Add one more size M shirt to demo cart" })
      .click();
    await expect(page.locator("#bag-total")).toHaveText(
      "Fictional demo total: $70.00 USD",
    );
    await page.locator("#checkout-button").click();
    await expect(page).toHaveURL(/checkout\.html$/);
    await assertNoHorizontalOverflow();

    await page.locator("#demo-zip").fill("12abc");
    await page.getByRole("button", { name: "Continue to review" }).click();
    await expect(page.locator("#checkout-shipping-step")).toBeVisible();
    expect(
      await page.locator("#demo-zip").evaluate((input) => input.validity.valid),
    ).toBe(false);

    await page.locator("#demo-zip").fill("07102");
    await page.getByRole("button", { name: "Continue to review" }).click();
    await expect(page.locator("#checkout-review-step")).toBeVisible();
    await expect(page.locator("#review-total")).toHaveText(
      "Fictional demo total: $70.00 USD",
    );
    await page.getByRole("button", { name: "Place demo order" }).click();
    const reference = await page.locator("#receipt-reference").textContent();
    const total = await page.locator("#receipt-total").textContent();
    expect(reference).toMatch(/^BT-DEMO-/);
    expect(total).toBe("$70.00 USD");

    await page.reload();
    await expect(page.locator("#checkout-receipt")).toBeHidden();
    await page.getByRole("link", { name: "View demo order history" }).click();
    await expect(page).toHaveURL(/orders\.html$/);
    await expect(page.locator("#order-history-list")).toContainText(reference);
    await expect(page.locator("#order-history-list")).toContainText(total);
    await assertNoHorizontalOverflow();
  }
});
